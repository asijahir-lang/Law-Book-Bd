import { GoogleGenAI } from '@google/genai';

let cachedClient: GoogleGenAI | null = null;

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim().length > 0);
}

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  if (!cachedClient) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedClient;
}

export interface SourcePageInput {
  pageNumber: number;
  text: string;
}

export interface GeneratedStudyItem {
  type: 'provision' | 'definition' | 'mcq' | 'written' | 'viva';
  chapterTitle: string;
  sectionNumber: string;
  title: string;
  originalText: string;
  explanationBn: string;
  question: string;
  options: string[];
  correctIndex: number;
  modelAnswer: string;
  sourcePage: number;
  sourceEndPage: number;
  sourceQuote: string;
  needsReview: boolean;
  uncertaintyNote: string;
}

export interface ProcessSectionResult {
  detectedChapterTitle: string;
  items: GeneratedStudyItem[];
}

const STRICT_LEGAL_SYSTEM_INSTRUCTION = `You are a careful, factual legal study assistant for the Bangladesh Bar Council enrollment exam.
CRITICAL ANTI-HALLUCINATION RULES:
1. Work STRICTLY from the provided PDF page text. NEVER invent laws, section numbers, amendments, case citations, years, punishments, exceptions, or answers that are NOT clearly supported by the provided text.
2. ALWAYS preserve the EXACT original wording (in English or Bengali exactly as written in the source) inside "originalText". NEVER paraphrase, alter, or translate "originalText".
3. Put simple, clear, exam-focused Bengali explanations in "explanationBn", strictly separate from "originalText".
4. Every single generated item MUST include the exact integer "sourcePage" number matching one of the provided [PAGE X] markers, and a short verbatim "sourceQuote" copied from that page.
5. If ANY part of the source text is truncated, OCR-corrupted, ambiguous, missing a referenced sub-section/amendment, or if an answer cannot be confirmed 100% from the provided text, set "needsReview": true and briefly explain in Bengali inside "uncertaintyNote" what the student should verify manually.
6. Write titles, explanations, MCQ options/questions, written Q&A, and viva Q&A in natural, readable Bengali (keeping standard English legal section terms like "Section 302", "Culpable Homicide", "Decree" in parentheses where helpful).
7. For "mcq" items: provide EXACTLY 4 distinct options in "options", "correctIndex" from 0 to 3 strictly verified by the source text, and put the reasoning with page/section reference inside "explanationBn".
8. For non-mcq items: set "options": [] and "correctIndex": -1.
9. Return strictly valid JSON matching the requested schema.`;

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient =
        msg.includes('429') ||
        msg.includes('503') ||
        msg.includes('500') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('timeout') ||
        msg.includes('fetch failed');
      if (!isTransient || attempt === maxRetries) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 800 * Math.pow(2, attempt)));
    }
  }
  throw lastErr;
}

export async function processPdfSection(params: {
  lawName: string;
  chapterHint: string;
  pages: SourcePageInput[];
  generateTypes: {
    provisions: boolean;
    definitions: boolean;
    mcqs: boolean;
    written: boolean;
    viva: boolean;
  };
}): Promise<ProcessSectionResult> {
  const ai = getAiClient();
  const minPage = Math.min(...params.pages.map((p) => p.pageNumber));
  const maxPage = Math.max(...params.pages.map((p) => p.pageNumber));

  const pageDump = params.pages
    .map((p) => `[PAGE ${p.pageNumber}]\n${p.text.slice(0, 14000)}`)
    .join('\n\n');

  const requestedList: string[] = [];
  if (params.generateTypes.provisions) requestedList.push('provision (exact original law provisions with separate simple Bengali explanation)');
  if (params.generateTypes.definitions) requestedList.push('definition (key legal terms & definitions directly from the text)');
  if (params.generateTypes.mcqs) requestedList.push('mcq (3-6 high-yield 4-option MCQs with verified answer and explanation)');
  if (params.generateTypes.written) requestedList.push('written (1-2 Bangladesh Bar Council style written questions with structured Bengali model answers citing exact sections from the text)');
  if (params.generateTypes.viva) requestedList.push('viva (2-3 crisp viva questions and direct exam-ready answers)');

  const prompt = `Law / Subject: ${params.lawName || 'Specified in source text'}
Chapter Hint: ${params.chapterHint || 'Detect from source text'}
Valid sourcePage range: ${minPage} to ${maxPage}

Generate the following study items ONLY from the source pages below:
${requestedList.map((r) => `- ${r}`).join('\n')}

Keep the output concise, high-accuracy, and strictly grounded in the text. Total items should be between 4 and 14 depending on how rich the text is. If the text contains very little legal substance (e.g. cover page, index, blank OCR), return fewer items or mark them needsReview: true.

SOURCE TEXT:
${pageDump}`;

  const schema = {
    type: 'object',
    properties: {
      detectedChapterTitle: {
        type: 'string',
        description: 'Detected chapter or topic heading in Bengali/English, or empty string if unclear.',
      },
      items: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            type: {
              type: 'string',
              enum: ['provision', 'definition', 'mcq', 'written', 'viva'],
            },
            chapterTitle: { type: 'string' },
            sectionNumber: { type: 'string', description: 'Exact section/article/order/rule number from source, or empty string if none.' },
            title: { type: 'string', description: 'Clear concise Bengali title.' },
            originalText: { type: 'string', description: 'EXACT verbatim text from source PDF (no paraphrasing). Empty if not applicable.' },
            explanationBn: { type: 'string', description: 'Simple Bengali explanation separate from originalText.' },
            question: { type: 'string', description: 'Question text for mcq/written/viva; empty string for provision/definition.' },
            options: {
              type: 'array',
              items: { type: 'string' },
              description: 'Exactly 4 options for mcq, empty array [] otherwise.',
            },
            correctIndex: { type: 'integer', description: '0-3 for mcq, -1 otherwise.' },
            modelAnswer: { type: 'string', description: 'Model answer for written or viva; empty string otherwise.' },
            sourcePage: { type: 'integer', description: `Exact page number between ${minPage} and ${maxPage}.` },
            sourceEndPage: { type: 'integer', description: 'Ending page number >= sourcePage.' },
            sourceQuote: { type: 'string', description: 'Short verbatim quote (max 250 chars) from sourcePage proving this item.' },
            needsReview: { type: 'boolean', description: 'True if ANY uncertainty, OCR ambiguity, or unverified reference exists.' },
            uncertaintyNote: { type: 'string', description: 'Bengali note explaining what to verify manually if needsReview is true.' },
          },
          required: [
            'type',
            'chapterTitle',
            'sectionNumber',
            'title',
            'originalText',
            'explanationBn',
            'question',
            'options',
            'correctIndex',
            'modelAnswer',
            'sourcePage',
            'sourceEndPage',
            'sourceQuote',
            'needsReview',
            'uncertaintyNote',
          ],
        },
      },
    },
    required: ['detectedChapterTitle', 'items'],
  };

  const interaction = await withRetry(() =>
    ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: STRICT_LEGAL_SYSTEM_INSTRUCTION,
      input: prompt,
      store: false,
      generation_config: {
        thinking_level: 'low',
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema,
      },
    }),
  );

  const rawText = interaction.output_text?.trim();
  if (!rawText) {
    throw new Error('Gemini returned an empty response for this section.');
  }
  const parsed = JSON.parse(rawText) as ProcessSectionResult;
  const pageSet = new Set(params.pages.map((p) => p.pageNumber));

  const safeItems: GeneratedStudyItem[] = (Array.isArray(parsed.items) ? parsed.items : [])
    .slice(0, 20)
    .map((item) => {
      const clampedPage = pageSet.has(item.sourcePage)
        ? item.sourcePage
        : Math.max(minPage, Math.min(maxPage, Number(item.sourcePage) || minPage));
      const clampedEnd = Math.max(clampedPage, Math.min(maxPage, Number(item.sourceEndPage) || clampedPage));
      const isMcq = item.type === 'mcq';
      const opts = isMcq && Array.isArray(item.options) ? item.options.slice(0, 4).map((o) => String(o).slice(0, 500)) : [];
      const validMcq = isMcq && opts.length === 4 && item.correctIndex >= 0 && item.correctIndex <= 3;

      return {
        type: ['provision', 'definition', 'mcq', 'written', 'viva'].includes(item.type)
          ? item.type
          : 'provision',
        chapterTitle: String(item.chapterTitle || parsed.detectedChapterTitle || params.chapterHint || '').slice(0, 200),
        sectionNumber: String(item.sectionNumber || '').slice(0, 80),
        title: String(item.title || 'আইনগত বিষয়').slice(0, 300),
        originalText: String(item.originalText || '').slice(0, 12000),
        explanationBn: String(item.explanationBn || '').slice(0, 10000),
        question: String(item.question || '').slice(0, 2000),
        options: validMcq ? opts : [],
        correctIndex: validMcq ? item.correctIndex : -1,
        modelAnswer: String(item.modelAnswer || '').slice(0, 12000),
        sourcePage: clampedPage,
        sourceEndPage: clampedEnd,
        sourceQuote: String(item.sourceQuote || '').slice(0, 1200),
        needsReview: Boolean(item.needsReview) || (isMcq && !validMcq),
        uncertaintyNote:
          isMcq && !validMcq
            ? 'MCQ অপশন বা সঠিক উত্তর অসম্পূর্ণ। অনুগ্রহ করে ম্যানুয়ালি যাচাই করুন।'
            : String(item.uncertaintyNote || '').slice(0, 600),
      };
    });

  return {
    detectedChapterTitle: String(parsed.detectedChapterTitle || params.chapterHint || '').slice(0, 200),
    items: safeItems,
  };
}

export async function refineStudyExplanation(params: {
  lawName: string;
  sectionNumber: string;
  originalText: string;
  currentExplanation: string;
  action: 'simplify' | 'exam_tips' | 'verify_check';
}): Promise<{ explanationBn: string; needsReview: boolean; uncertaintyNote: string }> {
  const ai = getAiClient();
  const actionGuide =
    params.action === 'simplify'
      ? 'Rewrite a very easy-to-understand Bengali explanation for a law student preparing on an Android phone. Keep all facts strictly grounded in originalText.'
      : params.action === 'exam_tips'
        ? 'Add structured exam-ready bullet points in Bengali (key ingredients, exceptions ONLY if stated in originalText, and how Bar Council asks it).'
        : 'Compare currentExplanation against originalText and flag any inaccuracy, missing exception, or unverified claim.';

  const schema = {
    type: 'object',
    properties: {
      explanationBn: { type: 'string' },
      needsReview: { type: 'boolean' },
      uncertaintyNote: { type: 'string' },
    },
    required: ['explanationBn', 'needsReview', 'uncertaintyNote'],
  };

  const interaction = await withRetry(() =>
    ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: STRICT_LEGAL_SYSTEM_INSTRUCTION,
      input: `Law: ${params.lawName}\nSection: ${params.sectionNumber}\nTask: ${actionGuide}\n\nORIGINAL TEXT:\n${params.originalText.slice(0, 10000)}\n\nCURRENT EXPLANATION:\n${params.currentExplanation.slice(0, 6000)}`,
      store: false,
      generation_config: { thinking_level: 'low' },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema,
      },
    }),
  );

  const rawText = interaction.output_text?.trim();
  if (!rawText) throw new Error('Empty response from Gemini.');
  return JSON.parse(rawText) as { explanationBn: string; needsReview: boolean; uncertaintyNote: string };
}

export async function answerFromSourcePages(params: {
  question: string;
  lawName: string;
  pages: SourcePageInput[];
}): Promise<{ answerBn: string; citedPages: number[]; needsReview: boolean; uncertaintyNote: string }> {
  const ai = getAiClient();
  const context = params.pages
    .map((p) => `[PAGE ${p.pageNumber}]\n${p.text.slice(0, 8000)}`)
    .join('\n\n');

  const schema = {
    type: 'object',
    properties: {
      answerBn: { type: 'string' },
      citedPages: { type: 'array', items: { type: 'integer' } },
      needsReview: { type: 'boolean' },
      uncertaintyNote: { type: 'string' },
    },
    required: ['answerBn', 'citedPages', 'needsReview', 'uncertaintyNote'],
  };

  const interaction = await withRetry(() =>
    ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        STRICT_LEGAL_SYSTEM_INSTRUCTION +
        '\nIf the answer is NOT present in the provided SOURCE TEXT, clearly reply in Bengali that it was not found in the uploaded pages, and set needsReview: true. Do NOT guess from outside memory.',
      input: `Law: ${params.lawName || 'Uploaded PDF'}\nQuestion: ${params.question}\n\nSOURCE TEXT:\n${context}`,
      store: false,
      generation_config: { thinking_level: 'low' },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema,
      },
    }),
  );

  const rawText = interaction.output_text?.trim();
  if (!rawText) throw new Error('Empty response from Gemini.');
  return JSON.parse(rawText) as {
    answerBn: string;
    citedPages: number[];
    needsReview: boolean;
    uncertaintyNote: string;
  };
}
