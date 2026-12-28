import type { Timestamp } from 'firebase/firestore';

export type ThemeMode = 'light' | 'dark' | 'system';

export type LawCategory = 'substantive' | 'procedural' | 'evidence' | 'professional' | 'other';

export type PdfStatus =
  | 'uploaded'
  | 'extracting'
  | 'ready'
  | 'processing'
  | 'completed'
  | 'partial'
  | 'error';

export type StorageMode = 'indexeddb' | 'firebase_storage' | 'none';

export type ChunkStatus = 'pending' | 'processing' | 'done' | 'error';

export type StudyItemType = 'provision' | 'definition' | 'mcq' | 'written' | 'viva';

export type ExamMode = 'mock' | 'law' | 'chapter' | 'bookmarks' | 'timed';

export type NavTab = 'home' | 'library' | 'study' | 'exam' | 'more';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  dailyGoalMinutes: number;
  dailyMcqGoal: number;
  examDate: string;
  totalStudyMinutes: number;
  streakDays: number;
  lastStudyDate: string;
  theme: ThemeMode;
  createdAt?: Timestamp | string | null;
  updatedAt?: Timestamp | string | null;
}

export interface Law {
  id: string;
  ownerId: string;
  name: string;
  shortCode: string;
  category: LawCategory;
  description: string;
  order: number;
  createdAt?: Timestamp | string | null;
  updatedAt?: Timestamp | string | null;
}

export interface PdfDocument {
  id: string;
  ownerId: string;
  title: string;
  fileName: string;
  fileHash: string;
  fileSizeBytes: number;
  pageCount: number;
  lawId: string;
  lawName: string;
  status: PdfStatus;
  processedPages: number;
  totalChunks: number;
  processedChunks: number;
  errorMessage: string;
  storagePath: string;
  storageMode: StorageMode;
  createdAt?: Timestamp | string | null;
  updatedAt?: Timestamp | string | null;
}

export interface PdfPage {
  id: string;
  ownerId: string;
  pdfId: string;
  pageNumber: number;
  text: string;
  charCount: number;
  createdAt?: Timestamp | string | null;
}

export interface ProcessingChunk {
  id: string;
  ownerId: string;
  pdfId: string;
  lawId: string;
  chapterTitle: string;
  chunkIndex: number;
  startPage: number;
  endPage: number;
  status: ChunkStatus;
  errorMessage: string;
  itemsGenerated: number;
  attempts: number;
  createdAt?: Timestamp | string | null;
  updatedAt?: Timestamp | string | null;
}

export interface StudyItem {
  id: string;
  ownerId: string;
  pdfId: string;
  pdfTitle: string;
  lawId: string;
  lawName: string;
  chapterTitle: string;
  sectionNumber: string;
  type: StudyItemType;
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
  isEditedByUser: boolean;
  isBookmarked: boolean;
  isMastered: boolean;
  personalNote: string;
  createdAt?: Timestamp | string | null;
  updatedAt?: Timestamp | string | null;
}

export interface ExamAttempt {
  id: string;
  ownerId: string;
  title: string;
  mode: ExamMode;
  lawId: string;
  durationSeconds: number;
  elapsedSeconds: number;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  finalScore: number;
  scorePercent: number;
  negativeMarking: boolean;
  questionIds: string[];
  answers: number[];
  createdAt?: Timestamp | string | null;
}

export interface DailyStudyLog {
  id: string;
  ownerId: string;
  date: string;
  studyMinutes: number;
  mcqsPracticed: number;
  mcqsCorrect: number;
  provisionsRead: number;
  examsCompleted: number;
  updatedAt?: Timestamp | string | null;
}

export interface PersonalNote {
  id: string;
  ownerId: string;
  title: string;
  content: string;
  lawId: string;
  lawName: string;
  sectionRef: string;
  sourcePdfId: string;
  sourcePage: number;
  isPinned: boolean;
  createdAt?: Timestamp | string | null;
  updatedAt?: Timestamp | string | null;
}

export interface StudyBackupPayload {
  version: number;
  exportedAt: string;
  laws: Omit<Law, 'createdAt' | 'updatedAt'>[];
  studyItems: Omit<StudyItem, 'createdAt' | 'updatedAt'>[];
  notes: Omit<PersonalNote, 'createdAt' | 'updatedAt'>[];
  dailyLogs: Omit<DailyStudyLog, 'updatedAt'>[];
}

export const BAR_COUNCIL_DEFAULT_LAWS: Array<{
  id: string;
  name: string;
  shortCode: string;
  category: LawCategory;
  description: string;
  order: number;
}> = [
  {
    id: 'law_cpc_1908',
    name: 'দেওয়ানী কার্যবিধি, ১৯০৮ (CPC)',
    shortCode: 'CPC 1908',
    category: 'procedural',
    description: 'The Code of Civil Procedure, 1908 — বাংলাদেশ বার কাউন্সিল সিলেবাসের দেওয়ানী পদ্ধতি আইন।',
    order: 1,
  },
  {
    id: 'law_sra_1877',
    name: 'সুনির্দিষ্ট প্রতিকার আইন, ১৮৭৭ (SRA)',
    shortCode: 'SRA 1877',
    category: 'substantive',
    description: 'The Specific Relief Act, 1877 — দখল পুনরুদ্ধার, চুক্তি কার্যকর, নিষেধাজ্ঞা ও ঘোষণামূলক ডিক্রি।',
    order: 2,
  },
  {
    id: 'law_crpc_1898',
    name: 'ফৌজদারী কার্যবিধি, ১৮৯৮ (CrPC)',
    shortCode: 'CrPC 1898',
    category: 'procedural',
    description: 'The Code of Criminal Procedure, 1898 — ফৌজদারী বিচার, তদন্ত, জামিন ও আপিল পদ্ধতি।',
    order: 3,
  },
  {
    id: 'law_penal_code_1860',
    name: 'দণ্ডবিধি, ১৮৬০ (Penal Code)',
    shortCode: 'PC 1860',
    category: 'substantive',
    description: 'The Penal Code, 1860 — অপরাধের সংজ্ঞা, সাধারণ ব্যতিক্রম ও শাস্তির বিধান।',
    order: 4,
  },
  {
    id: 'law_evidence_1872',
    name: 'সাক্ষ্য আইন, ১৮৭২ (Evidence Act)',
    shortCode: 'EA 1872',
    category: 'evidence',
    description: 'The Evidence Act, 1872 — প্রাসঙ্গিক ঘটনা, স্বীকারোক্তি, প্রমাণের ভার ও জেরা।',
    order: 5,
  },
  {
    id: 'law_limitation_1908',
    name: 'তামাদি আইন, ১৯০৮ (Limitation Act)',
    shortCode: 'LA 1908',
    category: 'procedural',
    description: 'The Limitation Act, 1908 — মামলা, আপিল ও দরখাস্তের নির্ধারিত সময়সীমা।',
    order: 6,
  },
  {
    id: 'law_bar_council_1972',
    name: 'বার কাউন্সিল অর্ডার ও বিধিমালা, ১৯৭২',
    shortCode: 'BCO 1972',
    category: 'professional',
    description: 'Bangladesh Legal Practitioners and Bar Council Order, 1972 — পেশাগত আচরণবিধি।',
    order: 7,
  },
];

export const ITEM_TYPE_LABELS: Record<StudyItemType, string> = {
  provision: 'মূল ধারা',
  definition: 'সংজ্ঞা',
  mcq: 'MCQ',
  written: 'লিখিত প্রশ্ন',
  viva: 'ভাইভা প্রশ্ন',
};

export const LAW_CATEGORY_LABELS: Record<LawCategory, string> = {
  substantive: 'মূল আইন',
  procedural: 'পদ্ধতিগত আইন',
  evidence: 'সাক্ষ্য আইন',
  professional: 'পেশাগত নীতি',
  other: 'অন্যান্য',
};

export const PDF_STATUS_LABELS: Record<PdfStatus, string> = {
  uploaded: 'আপলোড হয়েছে',
  extracting: 'টেক্সট বের হচ্ছে',
  ready: 'প্রসেসের জন্য প্রস্তুত',
  processing: 'AI বিশ্লেষণ চলছে',
  completed: 'সম্পন্ন',
  partial: 'আংশিক সম্পন্ন',
  error: 'ত্রুটি হয়েছে',
};

export function toBengaliDigits(value: number | string): string {
  const map = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(value).replace(/\d/g, (d) => map[Number(d)]);
}

export function getTodayDateId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatBytesBn(bytes: number): string {
  if (bytes < 1024) return `${toBengaliDigits(bytes)} B`;
  if (bytes < 1024 * 1024) return `${toBengaliDigits((bytes / 1024).toFixed(1))} KB`;
  return `${toBengaliDigits((bytes / (1024 * 1024)).toFixed(2))} MB`;
}

export function makeSafeId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}_${Date.now().toString(36)}_${rand}`;
}
