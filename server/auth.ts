import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import type { Request, Response, NextFunction } from 'express';

const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

interface CertCache {
  certs: Record<string, string>;
  expiresAt: number;
}

let certCache: CertCache = { certs: {}, expiresAt: 0 };

function loadFirebaseProjectId(): string {
  try {
    const cfgPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    const raw = fs.readFileSync(cfgPath, 'utf-8');
    const parsed = JSON.parse(raw) as { projectId?: string };
    return parsed.projectId || '';
  } catch {
    return process.env.FIREBASE_PROJECT_ID || '';
  }
}

const PROJECT_ID = loadFirebaseProjectId();

async function getGooglePublicCerts(): Promise<Record<string, string>> {
  const now = Date.now();
  if (now < certCache.expiresAt && Object.keys(certCache.certs).length > 0) {
    return certCache.certs;
  }
  const resp = await fetch(GOOGLE_CERTS_URL);
  if (!resp.ok) {
    throw new Error('Failed to fetch Firebase token signing certificates.');
  }
  const cacheControl = resp.headers.get('cache-control') || '';
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const maxAgeMs = maxAgeMatch ? Number(maxAgeMatch[1]) * 1000 : 3600 * 1000;
  const certs = (await resp.json()) as Record<string, string>;
  certCache = {
    certs,
    expiresAt: now + Math.min(maxAgeMs, 6 * 3600 * 1000),
  };
  return certs;
}

function base64UrlToBuffer(str: string): Buffer {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLen), 'base64');
}

export interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
}

export interface AuthedRequest extends Request {
  user?: VerifiedFirebaseUser;
}

export async function verifyFirebaseIdToken(token: string): Promise<VerifiedFirebaseUser> {
  if (!PROJECT_ID) {
    throw new Error('Firebase project ID is not configured on the server.');
  }
  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed authentication token.');
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = JSON.parse(base64UrlToBuffer(headerB64).toString('utf-8')) as {
    alg?: string;
    kid?: string;
  };
  if (header.alg !== 'RS256' || !header.kid) {
    throw new Error('Unsupported token signing algorithm.');
  }

  const certs = await getGooglePublicCerts();
  const certPem = certs[header.kid];
  if (!certPem) {
    throw new Error('Unknown token signing key.');
  }

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();

  const validSig = verifier.verify(certPem, base64UrlToBuffer(signatureB64));
  if (!validSig) {
    throw new Error('Invalid token signature.');
  }

  const payload = JSON.parse(base64UrlToBuffer(payloadB64).toString('utf-8')) as {
    iss?: string;
    aud?: string;
    exp?: number;
    iat?: number;
    sub?: string;
    email?: string;
    email_verified?: boolean;
  };

  const nowSec = Math.floor(Date.now() / 1000);
  if (payload.iss !== `https://securetoken.google.com/${PROJECT_ID}`) {
    throw new Error('Invalid token issuer.');
  }
  if (payload.aud !== PROJECT_ID) {
    throw new Error('Invalid token audience.');
  }
  if (!payload.exp || payload.exp <= nowSec) {
    throw new Error('Authentication token expired.');
  }
  if (!payload.iat || payload.iat > nowSec + 300) {
    throw new Error('Invalid token issued-at time.');
  }
  if (!payload.sub || payload.sub.length > 128) {
    throw new Error('Invalid token subject.');
  }

  return {
    uid: payload.sub,
    email: payload.email || '',
    emailVerified: Boolean(payload.email_verified),
  };
}

export async function requireFirebaseAuth(
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'লগইন করা আবশ্যক। অনুগ্রহ করে আবার সাইন ইন করুন।' });
      return;
    }
    const token = authHeader.slice(7).trim();
    if (!token) {
      res.status(401).json({ error: 'অবৈধ অথেনটিকেশন টোকেন।' });
      return;
    }
    const user = await verifyFirebaseIdToken(token);
    if (!user.emailVerified) {
      res.status(403).json({ error: 'আপনার ইমেইল যাচাইকৃত নয়।' });
      return;
    }
    req.user = user;
    next();
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Authentication failed';
    res.status(401).json({
      error: 'সেশন মেয়াদোত্তীর্ণ হয়েছে বা যাচাই করা যায়নি। পুনরায় লগইন করুন।',
      detail: message,
    });
  }
}

// Per-user sliding window rate limiter for AI routes (prevents runaway quota use)
const rateBuckets = new Map<string, number[]>();

export function aiRateLimit(maxPerMinute = 20) {
  return (req: AuthedRequest, res: Response, next: NextFunction): void => {
    const key = req.user?.uid || req.ip || 'anon';
    const now = Date.now();
    const windowStart = now - 60_000;
    const timestamps = (rateBuckets.get(key) || []).filter((ts) => ts > windowStart);
    if (timestamps.length >= maxPerMinute) {
      res.status(429).json({
        error: 'অনুগ্রহ করে একটু অপেক্ষা করুন। প্রতি মিনিটে অনুরোধের সীমা পূর্ণ হয়েছে।',
      });
      return;
    }
    timestamps.push(now);
    rateBuckets.set(key, timestamps);
    next();
  };
}
