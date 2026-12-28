import { auth } from './firebase';

export interface AiGenerateTypes {
  provisions: boolean;
  definitions: boolean;
  mcqs: boolean;
  written: boolean;
  viva: boolean;
}

export interface AiGeneratedStudyItem {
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

async function getAuthHeaders(): Promise<HeadersInit> {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('প্রথমে গুগল অ্যাকাউন্ট দিয়ে সাইন ইন করুন।');
  }
  const token = await user.getIdToken();
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function callProcessSectionApi(payload: {
  lawName: string;
  chapterHint: string;
  pages: Array<{ pageNumber: number; text: string }>;
  generateTypes: AiGenerateTypes;
}): Promise<{ detectedChapterTitle: string; items: AiGeneratedStudyItem[] }> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/ai/process-section', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as {
    error?: string;
    detectedChapterTitle?: string;
    items?: AiGeneratedStudyItem[];
  };
  if (!res.ok) {
    throw new Error(data.error || 'সার্ভার থেকে সঠিক উত্তর পাওয়া যায়নি।');
  }
  return {
    detectedChapterTitle: data.detectedChapterTitle || '',
    items: data.items || [],
  };
}

export async function callRefineItemApi(payload: {
  lawName: string;
  sectionNumber: string;
  originalText: string;
  currentExplanation: string;
  action: 'simplify' | 'exam_tips' | 'verify_check';
}): Promise<{ explanationBn: string; needsReview: boolean; uncertaintyNote: string }> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/ai/refine-item', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as {
    error?: string;
    explanationBn?: string;
    needsReview?: boolean;
    uncertaintyNote?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || 'ব্যাখ্যা পরিমার্জন করা যায়নি।');
  }
  return {
    explanationBn: data.explanationBn || payload.currentExplanation,
    needsReview: Boolean(data.needsReview),
    uncertaintyNote: data.uncertaintyNote || '',
  };
}

export async function callAskLawApi(payload: {
  question: string;
  lawName: string;
  pages: Array<{ pageNumber: number; text: string }>;
}): Promise<{ answerBn: string; citedPages: number[]; needsReview: boolean; uncertaintyNote: string }> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/ai/ask-law', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as {
    error?: string;
    answerBn?: string;
    citedPages?: number[];
    needsReview?: boolean;
    uncertaintyNote?: string;
  };
  if (!res.ok) {
    throw new Error(data.error || 'উত্তর তৈরি করা যায়নি।');
  }
  return {
    answerBn: data.answerBn || '',
    citedPages: Array.isArray(data.citedPages) ? data.citedPages : [],
    needsReview: Boolean(data.needsReview),
    uncertaintyNote: data.uncertaintyNote || '',
  };
}

export async function checkServerHealth(): Promise<{ ok: boolean; geminiConfigured: boolean }> {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) return { ok: false, geminiConfigured: false };
    return (await res.json()) as { ok: boolean; geminiConfigured: boolean };
  } catch {
    return { ok: false, geminiConfigured: false };
  }
}
