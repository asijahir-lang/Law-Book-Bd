export type LawId =
  | 'limitation'
  | 'bar_council'
  | 'evidence'
  | 'cpc'
  | 'sra'
  | 'crpc'
  | 'penal_code'
  | 'constitution';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type AppSection =
  | 'laws'            // ১. সকল আইন ও বই
  | 'sections'        // ২. আইনভিত্তিক ধারা
  | 'explanations'    // ৩. সহজ বাংলা ব্যাখ্যা
  | 'definitions'     // ৪. গুরুত্বপূর্ণ সংজ্ঞা
  | 'important'       // ৫. গুরুত্বপূর্ণ প্রশ্ন
  | 'mcq'             // ৬. MCQ প্রস্তুতি
  | 'written'         // ৭. লিখিত পরীক্ষা
  | 'viva'            // ৮. ভাইভা প্রস্তুতি
  | 'model_test'      // ৯. মডেল টেস্ট
  | 'results'         // ১০. পরীক্ষার ফলাফল
  | 'progress'        // ১১. পড়ার অগ্রগতি
  | 'bookmarks';      // ১২. গুরুত্বপূর্ণ বিষয় ও বুকমার্ক

export interface LawMeta {
  id: LawId;
  nameBn: string;
  nameEn: string;
  shortName: string;
  actNumber: string;
  category: string;
  pdfPath: string;
  pageCount: number;
  summary: string;
  structureNotes: string[];
  memoryTips?: string[];
  totalSectionsLabel: string;
}

export interface LawSectionEntry {
  id: string;
  lawId: LawId;
  chapter: string;
  number: string;         // যেমন: "ধারা ৩", "অনুচ্ছেদ ২৭", "আদেশ ৯ বিধি ১৩"
  title: string;
  originalProvision: string; // PDF-এর মূল আইনি ভাষা ও বিবরণ
  simpleExplanation: string; // সহজ বাংলা ব্যাখ্যা
  example?: string;
  keyPoints?: string[];
  penaltyOrLimit?: string;
  pdfPage: number;
  needsReview?: boolean;
  reviewNote?: string;
  isImportant?: boolean;
}

export interface LawDefinition {
  id: string;
  lawId: LawId;
  term: string;
  sectionRef: string;
  definition: string;
  simpleMeaning: string;
  pdfPage: number;
}

export interface McqItem {
  id: string;
  lawId: LawId;
  sectionRef: string;
  difficulty: Difficulty;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  pdfPage: number;
  needsReview?: boolean;
}

export interface WrittenQuestion {
  id: string;
  lawId: LawId;
  sectionRef: string;
  marks: number;
  question: string;
  answerOutline: string[];
  modelAnswer: string;
  pdfPage: number;
  isImportant?: boolean;
}

export interface VivaQuestion {
  id: string;
  lawId: LawId;
  sectionRef: string;
  category: 'সংজ্ঞা' | 'পার্থক্য' | 'ব্যাখ্যা' | 'তথ্য';
  question: string;
  answer: string;
  pdfPage: number;
}

export interface ModelTestResult {
  id: string;
  title: string;
  lawFilter: LawId | 'all';
  difficultyFilter: Difficulty | 'all';
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  negativeMarking: boolean;
  finalScore: number;
  scorePercent: number;
  elapsedSeconds: number;
  durationSeconds: number;
  completedAt: string;
  questionIds: string[];
  answers: number[];
}

export interface DailyProgress {
  date: string; // YYYY-MM-DD
  minutes: number;
  sectionsRead: number;
  mcqsAttempted: number;
  mcqsCorrect: number;
  testsCompleted: number;
}

export interface PersistedStudyState {
  readSectionIds: string[];
  bookmarkedIds: string[]; // section/def/mcq/written/viva IDs
  mcqAttemptMap: Record<string, { selected: number; correct: boolean }>;
  testResults: ModelTestResult[];
  dailyLogs: Record<string, DailyProgress>;
  dailyGoalMinutes: number;
  theme: 'light' | 'dark';
}

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'সহজ',
  medium: 'মধ্যম',
  hard: 'কঠিন',
};

export function toBnNum(val: number | string): string {
  const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(val).replace(/\d/g, (d) => digits[Number(d)]);
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const SECTION_MENU: Array<{ id: AppSection; num: string; label: string; shortLabel: string }> = [
  { id: 'laws', num: '১', label: 'সকল আইন ও বই', shortLabel: 'আইনসমূহ' },
  { id: 'sections', num: '২', label: 'আইনভিত্তিক ধারা', shortLabel: 'ধারাসমূহ' },
  { id: 'explanations', num: '৩', label: 'সহজ বাংলা ব্যাখ্যা', shortLabel: 'ব্যাখ্যা' },
  { id: 'definitions', num: '৪', label: 'গুরুত্বপূর্ণ সংজ্ঞা', shortLabel: 'সংজ্ঞা' },
  { id: 'important', num: '৫', label: 'গুরুত্বপূর্ণ প্রশ্ন', shortLabel: 'গুরুত্বপূর্ণ' },
  { id: 'mcq', num: '৬', label: 'MCQ প্রস্তুতি', shortLabel: 'MCQ' },
  { id: 'written', num: '৭', label: 'লিখিত পরীক্ষা', shortLabel: 'লিখিত' },
  { id: 'viva', num: '৮', label: 'ভাইভা প্রস্তুতি', shortLabel: 'ভাইভা' },
  { id: 'model_test', num: '৯', label: 'মডেল টেস্ট', shortLabel: 'মডেল টেস্ট' },
  { id: 'results', num: '১০', label: 'পরীক্ষার ফলাফল', shortLabel: 'ফলাফল' },
  { id: 'progress', num: '১১', label: 'পড়ার অগ্রগতি', shortLabel: 'অগ্রগতি' },
  { id: 'bookmarks', num: '১২', label: 'গুরুত্বপূর্ণ ও বুকমার্ক', shortLabel: 'বুকমার্ক' },
];
