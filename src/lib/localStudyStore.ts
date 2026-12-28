import { getTodayKey, type DailyProgress, type ModelTestResult, type PersistedStudyState } from '../data/types';

const STORAGE_KEY = 'law_study_bd_v2_state';

export function createDefaultState(): PersistedStudyState {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  return {
    readSectionIds: [],
    bookmarkedIds: [],
    mcqAttemptMap: {},
    testResults: [],
    dailyLogs: {},
    dailyGoalMinutes: 60,
    theme: prefersDark ? 'dark' : 'light',
  };
}

export function loadStudyState(): PersistedStudyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<PersistedStudyState>;
    const defaults = createDefaultState();
    return {
      readSectionIds: Array.isArray(parsed.readSectionIds) ? parsed.readSectionIds : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      mcqAttemptMap:
        parsed.mcqAttemptMap && typeof parsed.mcqAttemptMap === 'object' ? parsed.mcqAttemptMap : {},
      testResults: Array.isArray(parsed.testResults) ? parsed.testResults : [],
      dailyLogs: parsed.dailyLogs && typeof parsed.dailyLogs === 'object' ? parsed.dailyLogs : {},
      dailyGoalMinutes:
        typeof parsed.dailyGoalMinutes === 'number' && parsed.dailyGoalMinutes >= 10
          ? parsed.dailyGoalMinutes
          : defaults.dailyGoalMinutes,
      theme: parsed.theme === 'dark' || parsed.theme === 'light' ? parsed.theme : defaults.theme,
    };
  } catch {
    return createDefaultState();
  }
}

export function saveStudyState(state: PersistedStudyState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function getOrCreateDailyLog(
  dailyLogs: Record<string, DailyProgress>,
  dateKey: string = getTodayKey()
): DailyProgress {
  return (
    dailyLogs[dateKey] || {
      date: dateKey,
      minutes: 0,
      sectionsRead: 0,
      mcqsAttempted: 0,
      mcqsCorrect: 0,
      testsCompleted: 0,
    }
  );
}

export function exportBackupJson(state: PersistedStudyState): void {
  const payload = {
    app: 'Law Study BD – আইন শিক্ষা',
    version: 2,
    exportedAt: new Date().toISOString(),
    data: state,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `law-study-bd-backup-${getTodayKey()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function parseBackupJson(text: string): PersistedStudyState | null {
  try {
    const parsed = JSON.parse(text) as { data?: Partial<PersistedStudyState> } | Partial<PersistedStudyState>;
    const source: Partial<PersistedStudyState> =
      parsed && typeof parsed === 'object' && 'data' in parsed && parsed.data
        ? parsed.data
        : (parsed as Partial<PersistedStudyState>);
    if (!source || typeof source !== 'object') return null;

    const defaults = createDefaultState();
    return {
      readSectionIds: Array.isArray(source.readSectionIds) ? source.readSectionIds : [],
      bookmarkedIds: Array.isArray(source.bookmarkedIds) ? source.bookmarkedIds : [],
      mcqAttemptMap:
        source.mcqAttemptMap && typeof source.mcqAttemptMap === 'object' ? source.mcqAttemptMap : {},
      testResults: Array.isArray(source.testResults) ? source.testResults : [],
      dailyLogs: source.dailyLogs && typeof source.dailyLogs === 'object' ? source.dailyLogs : {},
      dailyGoalMinutes:
        typeof source.dailyGoalMinutes === 'number' && source.dailyGoalMinutes >= 10
          ? source.dailyGoalMinutes
          : defaults.dailyGoalMinutes,
      theme: source.theme === 'dark' || source.theme === 'light' ? source.theme : defaults.theme,
    };
  } catch {
    return null;
  }
}

export function getLast7Days(dailyLogs: Record<string, DailyProgress>): DailyProgress[] {
  const days: DailyProgress[] = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
    days.push(getOrCreateDailyLog(dailyLogs, key));
  }
  return days;
}

export function formatDurationBn(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function buildTestResult(params: {
  title: string;
  lawFilter: ModelTestResult['lawFilter'];
  difficultyFilter: ModelTestResult['difficultyFilter'];
  questionIds: string[];
  correctIndices: number[];
  answers: number[];
  negativeMarking: boolean;
  elapsedSeconds: number;
  durationSeconds: number;
}): ModelTestResult {
  let answeredCount = 0;
  let correctCount = 0;
  let wrongCount = 0;

  params.answers.forEach((ans, idx) => {
    if (ans >= 0) {
      answeredCount += 1;
      if (ans === params.correctIndices[idx]) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    }
  });

  const penalty = params.negativeMarking ? wrongCount * 0.25 : 0;
  const finalScore = Math.max(0, Number((correctCount - penalty).toFixed(2)));
  const scorePercent =
    params.questionIds.length > 0 ? Math.round((finalScore / params.questionIds.length) * 100) : 0;

  return {
    id: `test_${Date.now()}`,
    title: params.title,
    lawFilter: params.lawFilter,
    difficultyFilter: params.difficultyFilter,
    totalQuestions: params.questionIds.length,
    answeredCount,
    correctCount,
    wrongCount,
    negativeMarking: params.negativeMarking,
    finalScore,
    scorePercent,
    elapsedSeconds: params.elapsedSeconds,
    durationSeconds: params.durationSeconds,
    completedAt: new Date().toISOString(),
    questionIds: params.questionIds,
    answers: params.answers,
  };
}
