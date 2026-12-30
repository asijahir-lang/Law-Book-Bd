import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { z } from 'zod';
import { createServer as createViteServer } from 'vite';
import { requireFirebaseAuth, aiRateLimit, type AuthedRequest } from './server/auth.ts';
import {
  isGeminiConfigured,
  processPdfSection,
  refineStudyExplanation,
  answerFromSourcePages,
} from './server/gemini.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const pageSchema = z.object({
  pageNumber: z.number().int().min(1).max(3000),
  text: z.string().max(45000),
});

const processSectionSchema = z.object({
  lawName: z.string().max(160).default(''),
  chapterHint: z.string().max(200).default(''),
  pages: z.array(pageSchema).min(1).max(12),
  generateTypes: z
    .object({
      provisions: z.boolean().default(true),
      definitions: z.boolean().default(true),
      mcqs: z.boolean().default(true),
      written: z.boolean().default(true),
      viva: z.boolean().default(true),
    })
    .default({
      provisions: true,
      definitions: true,
      mcqs: true,
      written: true,
      viva: true,
    }),
});

const refineItemSchema = z.object({
  lawName: z.string().max(160).default(''),
  sectionNumber: z.string().max(80).default(''),
  originalText: z.string().min(1).max(12000),
  currentExplanation: z.string().max(10000).default(''),
  action: z.enum(['simplify', 'exam_tips', 'verify_check']),
});

const askLawSchema = z.object({
  question: z.string().min(2).max(1000),
  lawName: z.string().max(160).default(''),
  pages: z.array(pageSchema).min(1).max(8),
});

function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('GEMINI_API_KEY')) {
    return {
      status: 503,
      message: 'সার্ভারে Gemini API কী কনফিগার করা নেই। Settings > Secrets প্যানেল থেকে চেক করুন।',
    };
  }
  if (raw.includes('429') || raw.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'এআই অনুরোধের কোটা সাময়িকভাবে পূর্ণ হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।',
    };
  }
  if (raw.includes('403') || raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID')) {
    return {
      status: 502,
      message: 'Gemini API কী যাচাই করা যায়নি। Settings > Secrets প্যানেল থেকে যাচাই করুন।',
    };
  }
  return {
    status: 500,
    message: 'এআই প্রসেসিংয়ে সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।',
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '2mb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, geminiConfigured: isGeminiConfigured() });
  });

  app.post(
    '/api/ai/process-section',
    requireFirebaseAuth,
    aiRateLimit(20),
    async (req: AuthedRequest, res) => {
      const parsed = processSectionSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: 'অনুরোধের তথ্য সঠিক নয়।',
          details: parsed.error.flatten(),
        });
        return;
      }
      const totalChars = parsed.data.pages.reduce((acc, p) => acc + p.text.trim().length, 0);
      if (totalChars < 20) {
        res.status(400).json({
          error: 'এই পৃষ্ঠাগুলোতে পর্যাপ্ত পাঠ্য পাওয়া যায়নি। স্ক্যান করা PDF হলে ম্যানুয়ালি টেক্সট যোগ করুন।',
        });
        return;
      }
      try {
        const result = await processPdfSection(parsed.data);
        res.json(result);
      } catch (err) {
        console.error('[AI process-section error]', err);
        const formatted = formatGeminiError(err);
        res.status(formatted.status).json({ error: formatted.message });
      }
    },
  );

  app.post(
    '/api/ai/refine-item',
    requireFirebaseAuth,
    aiRateLimit(25),
    async (req: AuthedRequest, res) => {
      const parsed = refineItemSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'অনুরোধের তথ্য সঠিক নয়।' });
        return;
      }
      try {
        const result = await refineStudyExplanation(parsed.data);
        res.json(result);
      } catch (err) {
        console.error('[AI refine-item error]', err);
        const formatted = formatGeminiError(err);
        res.status(formatted.status).json({ error: formatted.message });
      }
    },
  );

  app.post(
    '/api/ai/ask-law',
    requireFirebaseAuth,
    aiRateLimit(25),
    async (req: AuthedRequest, res) => {
      const parsed = askLawSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'প্রশ্ন বা উৎস পৃষ্ঠা সঠিক নয়।' });
        return;
      }
      try {
        const result = await answerFromSourcePages(parsed.data);
        res.json(result);
      } catch (err) {
        console.error('[AI ask-law error]', err);
        const formatted = formatGeminiError(err);
        res.status(formatted.status).json({ error: formatted.message });
      }
    },
  );

  // Unknown API routes return clean JSON 404
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API রুট পাওয়া যায়নি।' });
  });

  // Serve canonical PWA manifest with proper MIME type and no-cache in both dev and prod
  const serveManifest = (_req: express.Request, res: express.Response) => {
    const prodManifest = path.resolve(process.cwd(), 'dist', 'manifest.json');
    const publicManifest = path.resolve(process.cwd(), 'public', 'manifest.json');
    const manifestPath = IS_PROD && fs.existsSync(prodManifest) ? prodManifest : publicManifest;
    if (!fs.existsSync(manifestPath)) {
      res.status(404).json({ error: 'manifest.json not found' });
      return;
    }
    res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(manifestPath);
  };
  app.get('/manifest.json', serveManifest);
  app.get('/manifest.webmanifest', serveManifest);

  if (!IS_PROD) {
    // Cleanly retire any stale dev-sw.js previously registered in user browsers
    app.get('/dev-sw.js', (_req, res) => {
      res.setHeader('Content-Type', 'text/javascript; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.send(
        `self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',(e)=>{e.waitUntil((async()=>{try{const keys=await caches.keys();await Promise.all(keys.map((k)=>caches.delete(k)));}catch{}try{await self.registration.unregister();}catch{}try{const clients=await self.clients.matchAll({type:'window'});for(const c of clients){c.navigate(c.url);}}catch{}})());});`,
      );
    });

    const vite = await createViteServer({
      plugins: [
        {
          name: 'disable-hmr-ws-client',
          apply: 'serve',
          enforce: 'post',
          transform(code, id) {
            if (id.includes('vite/dist/client/client.mjs')) {
              return code
                .replace(
                  'transport.connect(createHMRHandler(handleMessage));',
                  '/* HMR WebSocket disabled in this environment */',
                )
                .replace(
                  'else throw new SendBeforeConnectError("send was called before connect");',
                  'else return;',
                );
            }
            return null;
          },
        },
      ],
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1d',
        setHeaders: (res, filePath) => {
          if (
            filePath.endsWith('sw.js') ||
            filePath.endsWith('manifest.json') ||
            filePath.endsWith('manifest.webmanifest')
          ) {
            res.setHeader('Cache-Control', 'no-cache');
          }
          if (filePath.endsWith('manifest.json') || filePath.endsWith('manifest.webmanifest')) {
            res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
          }
        },
      }),
    );
    app.get('*', (_req, res) => {
      const indexFile = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(503).send('App build missing. Run npm run build.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Law Study BD server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
