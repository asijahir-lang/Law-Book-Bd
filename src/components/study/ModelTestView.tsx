import { CheckCircle2, ChevronLeft, ChevronRight, Clock, Play, RotateCcw, XCircle } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_LAWS,
  ALL_MCQS,
  DIFFICULTY_LABELS,
  LAW_BY_ID,
  toBnNum,
  type Difficulty,
  type LawId,
  type McqItem,
  type ModelTestResult,
} from '../../data';
import { buildTestResult, formatDurationBn } from '../../lib/localStudyStore';

interface ModelTestViewProps {
  onCompleteTest: (result: ModelTestResult) => void;
  isTestOpen?: boolean;
  onTestOpenChange?: (open: boolean) => void;
}

const OPTION_LABELS = ['ক', 'খ', 'গ', 'ঘ'];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function ModelTestView({
  onCompleteTest,
  isTestOpen = false,
  onTestOpenChange,
}: ModelTestViewProps) {
  const [lawFilter, setLawFilter] = useState<LawId | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('all');
  const [questionCount, setQuestionCount] = useState(20);
  const [durationMinutes, setDurationMinutes] = useState(20);
  const [negativeMarking, setNegativeMarking] = useState(true);

  const [activeQuestions, setActiveQuestions] = useState<McqItem[] | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [totalDurationSeconds, setTotalDurationSeconds] = useState(0);
  const [result, setResult] = useState<ModelTestResult | null>(null);

  const submittedRef = useRef(false);

  const availablePool = useMemo(() => {
    return ALL_MCQS.filter((q) => {
      if (lawFilter !== 'all' && q.lawId !== lawFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [lawFilter, difficultyFilter]);

  const finishExam = useCallback(
    (questions: McqItem[], ansArr: number[], remSec: number, durSec: number) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      const lawName = lawFilter === 'all' ? 'সকল আইন (পূর্ণাঙ্গ)' : LAW_BY_ID[lawFilter].shortName;
      const diffName = difficultyFilter === 'all' ? 'সকল স্তর' : DIFFICULTY_LABELS[difficultyFilter];
      const testRes = buildTestResult({
        title: `${lawName} · ${diffName}`,
        lawFilter,
        difficultyFilter,
        questionIds: questions.map((q) => q.id),
        correctIndices: questions.map((q) => q.correctIndex),
        answers: ansArr,
        negativeMarking,
        elapsedSeconds: Math.max(1, durSec - remSec),
        durationSeconds: durSec,
      });
      setResult(testRes);
      onCompleteTest(testRes);
    },
    [lawFilter, difficultyFilter, negativeMarking, onCompleteTest]
  );

  useEffect(() => {
    if (!activeQuestions || result) return;
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeQuestions, result]);

  useEffect(() => {
    if (activeQuestions && !result && remainingSeconds === 0 && totalDurationSeconds > 0) {
      finishExam(activeQuestions, answers, 0, totalDurationSeconds);
    }
  }, [activeQuestions, result, remainingSeconds, totalDurationSeconds, answers, finishExam]);

  const prevTestOpenRef = useRef(isTestOpen);
  useEffect(() => {
    if (prevTestOpenRef.current && !isTestOpen) {
      setActiveQuestions(null);
      setResult(null);
      submittedRef.current = false;
    }
    prevTestOpenRef.current = isTestOpen;
  }, [isTestOpen]);

  const startExam = () => {
    if (availablePool.length === 0) return;
    submittedRef.current = false;
    const picked = shuffleArray(availablePool).slice(0, Math.min(questionCount, availablePool.length));
    const durSec = durationMinutes * 60;
    setActiveQuestions(picked);
    setAnswers(new Array(picked.length).fill(-1));
    setCurrentIndex(0);
    setTotalDurationSeconds(durSec);
    setRemainingSeconds(durSec);
    setResult(null);
    onTestOpenChange?.(true);
  };

  const resetToSetup = () => {
    setActiveQuestions(null);
    setResult(null);
    submittedRef.current = false;
    onTestOpenChange?.(false);
  };

  // --- Result View ---
  if (result && activeQuestions) {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl border border-[#E3E7E3] bg-white p-6 dark:border-[#23332D] dark:bg-[#141F1B]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-[#9A7428] dark:text-[#D4AB58]">মডেল টেস্ট সম্পন্ন</p>
              <h1 className="mt-1 font-serif-bn text-2xl font-bold text-[#18221E] dark:text-[#EDF2EF]">
                {result.title}
              </h1>
              <p className="mt-1 text-xs text-[#596861] dark:text-[#98A8A0]">
                সময় লেগেছে: {toBnNum(formatDurationBn(result.elapsedSeconds))} · নেগেটিভ মার্কিং:{' '}
                {result.negativeMarking ? 'চালু (০.২৫)' : 'বন্ধ'}
              </p>
            </div>

            <div className="rounded-xl border border-[#D7E6DF] bg-[#F2F8F5] px-5 py-3 text-center dark:border-[#213B31] dark:bg-[#11211B]">
              <div className="font-mono-num text-3xl font-bold text-[#0B4F3A] dark:text-[#34A882]">
                {toBnNum(result.finalScore)} / {toBnNum(result.totalQuestions)}
              </div>
              <div className="text-xs font-medium text-[#0B4F3A] dark:text-[#86C9AE]">
                {toBnNum(result.scorePercent)}% নম্বর
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-[#F8F9F6] p-3 dark:bg-[#0E1613]">
              <div className="font-mono-num text-lg font-bold text-[#0B4F3A] dark:text-[#34A882]">
                {toBnNum(result.correctCount)}
              </div>
              <div className="text-xs text-[#596861] dark:text-[#98A8A0]">সঠিক</div>
            </div>
            <div className="rounded-xl bg-[#F8F9F6] p-3 dark:bg-[#0E1613]">
              <div className="font-mono-num text-lg font-bold text-[#B42318] dark:text-[#F97066]">
                {toBnNum(result.wrongCount)}
              </div>
              <div className="text-xs text-[#596861] dark:text-[#98A8A0]">ভুল</div>
            </div>
            <div className="rounded-xl bg-[#F8F9F6] p-3 dark:bg-[#0E1613]">
              <div className="font-mono-num text-lg font-bold text-[#596861] dark:text-[#98A8A0]">
                {toBnNum(result.totalQuestions - result.answeredCount)}
              </div>
              <div className="text-xs text-[#596861] dark:text-[#98A8A0]">অনুত্তরিত</div>
            </div>
          </div>

          <button
            type="button"
            onClick={resetToSetup}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B4F3A] px-5 text-sm font-medium text-white hover:bg-[#083B2B] dark:bg-[#1E7E5F]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>নতুন মডেল টেস্ট দিন</span>
          </button>
        </div>

        <div className="space-y-3">
          <h2 className="text-base font-semibold text-[#18221E] dark:text-[#EDF2EF]">উত্তর বিশ্লেষণ</h2>
          {activeQuestions.map((q, idx) => {
            const userAns = result.answers[idx];
            const isCorrect = userAns === q.correctIndex;
            const isSkipped = userAns < 0;

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]"
              >
                <div className="flex items-start justify-between gap-2 text-xs text-[#596861] dark:text-[#98A8A0]">
                  <span>
                    প্রশ্ন {toBnNum(idx + 1)} · {LAW_BY_ID[q.lawId].shortName} · {q.sectionRef} · পৃ. {toBnNum(q.pdfPage)}
                  </span>
                  <span
                    className={`font-semibold ${
                      isSkipped
                        ? 'text-[#596861] dark:text-[#98A8A0]'
                        : isCorrect
                          ? 'text-[#0B4F3A] dark:text-[#34A882]'
                          : 'text-[#B42318] dark:text-[#F97066]'
                    }`}
                  >
                    {isSkipped ? 'অনুত্তরিত' : isCorrect ? 'সঠিক' : 'ভুল'}
                  </span>
                </div>
                <p className="mt-1.5 font-serif-bn text-sm font-semibold text-[#18221E] dark:text-[#EDF2EF]">
                  {q.question}
                </p>
                <div className="mt-2 space-y-1 text-xs">
                  {!isSkipped && !isCorrect && (
                    <p className="flex items-center gap-1.5 text-[#B42318] dark:text-[#F97066]">
                      <XCircle className="h-3.5 w-3.5" /> আপনার উত্তর: ({OPTION_LABELS[userAns]}) {q.options[userAns]}
                    </p>
                  )}
                  <p className="flex items-center gap-1.5 text-[#0B4F3A] dark:text-[#34A882]">
                    <CheckCircle2 className="h-3.5 w-3.5" /> সঠিক উত্তর: ({OPTION_LABELS[q.correctIndex]}) {q.options[q.correctIndex]}
                  </p>
                  <p className="pt-1 text-[#425049] dark:text-[#B4C2BB]">{q.explanation}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // --- Active Exam View ---
  if (activeQuestions) {
    const q = activeQuestions[currentIndex];
    const answeredCount = answers.filter((a) => a >= 0).length;
    const isLowTime = remainingSeconds <= 60;

    return (
      <div className="space-y-4">
        {/* Compact sticky-feel top strip inside exam */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E3E7E3] bg-white px-4 py-3 dark:border-[#23332D] dark:bg-[#141F1B]">
          <div className="text-sm font-semibold text-[#18221E] dark:text-[#EDF2EF]">
            প্রশ্ন {toBnNum(currentIndex + 1)} / {toBnNum(activeQuestions.length)}
            <span className="ml-2 text-xs font-normal text-[#596861] dark:text-[#98A8A0]">
              (উত্তর: {toBnNum(answeredCount)})
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 font-mono-num text-base font-bold ${
                isLowTime ? 'text-[#B42318] dark:text-[#F97066]' : 'text-[#0B4F3A] dark:text-[#34A882]'
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>{toBnNum(formatDurationBn(remainingSeconds))}</span>
            </div>
            <button
              type="button"
              onClick={() => finishExam(activeQuestions, answers, remainingSeconds, totalDurationSeconds)}
              className="min-h-[40px] rounded-lg bg-[#0B4F3A] px-3.5 text-xs font-medium text-white hover:bg-[#083B2B] dark:bg-[#1E7E5F]"
            >
              জমা দিন
            </button>
          </div>
        </div>

        <article className="rounded-2xl border border-[#E3E7E3] bg-white p-5 sm:p-6 dark:border-[#23332D] dark:bg-[#141F1B]">
          <div className="text-xs text-[#596861] dark:text-[#98A8A0]">
            {LAW_BY_ID[q.lawId].shortName} · {q.sectionRef} · {DIFFICULTY_LABELS[q.difficulty]}
          </div>
          <h2 className="mt-2 font-serif-bn text-lg font-bold leading-snug text-[#18221E] dark:text-[#EDF2EF]">
            {q.question}
          </h2>

          <div className="mt-4 space-y-2.5">
            {q.options.map((opt, optIdx) => {
              const selected = answers[currentIndex] === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => {
                      const next = [...prev];
                      next[currentIndex] = optIdx;
                      return next;
                    })
                  }
                  className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition-colors ${
                    selected
                      ? 'border-[#0B4F3A] bg-[#E8F4EE] font-medium text-[#083B2B] dark:border-[#34A882] dark:bg-[#132C23] dark:text-[#B9ECDA]'
                      : 'border-[#DDE3DF] bg-[#F8F9F6] text-[#1F2C27] hover:border-[#0B4F3A] dark:border-[#24342E] dark:bg-[#0E1613] dark:text-[#DCE5E0]'
                  }`}
                >
                  <span className="font-semibold">({OPTION_LABELS[optIdx]})</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-[#D4DCD7] px-3.5 text-xs font-medium text-[#18221E] disabled:opacity-40 dark:border-[#2E4039] dark:text-[#EDF2EF]"
            >
              <ChevronLeft className="h-4 w-4" /> পূর্ববর্তী
            </button>

            <button
              type="button"
              disabled={currentIndex === activeQuestions.length - 1}
              onClick={() => setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1))}
              className="inline-flex min-h-[42px] items-center gap-1 rounded-xl border border-[#D4DCD7] px-3.5 text-xs font-medium text-[#18221E] disabled:opacity-40 dark:border-[#2E4039] dark:text-[#EDF2EF]"
            >
              পরবর্তী <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </article>

        {/* Question Palette */}
        <div className="rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]">
          <div className="mb-2 text-xs font-medium text-[#596861] dark:text-[#98A8A0]">প্রশ্ন তালিকা</div>
          <div className="flex flex-wrap gap-1.5">
            {activeQuestions.map((_, i) => {
              const isCurrent = i === currentIndex;
              const isAns = answers[i] >= 0;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentIndex(i)}
                  className={`h-9 w-9 rounded-lg border font-mono-num text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white dark:border-[#34A882] dark:bg-[#1E7E5F]'
                      : isAns
                        ? 'border-[#A7CEC0] bg-[#E8F4EE] text-[#083B2B] dark:border-[#2C5646] dark:bg-[#132C23] dark:text-[#9ADDC3]'
                        : 'border-[#E3E7E3] text-[#596861] dark:border-[#23332D] dark:text-[#98A8A0]'
                  }`}
                >
                  {toBnNum(i + 1)}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // --- Setup View ---
  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="font-serif-bn text-xl font-bold text-[#18221E] sm:text-2xl dark:text-[#EDF2EF]">
          ৯. মডেল টেস্ট (সময়বদ্ধ পরীক্ষা)
        </h1>
        <p className="text-sm text-[#596861] dark:text-[#98A8A0]">
          বার কাউন্সিল প্রিলির আদলে সময় ধরে পরীক্ষা দিন, নেগেটিভ মার্কিংসহ স্বয়ংক্রিয় স্কোর ও ব্যাখ্যা পান।
        </p>
      </div>

      <div className="rounded-2xl border border-[#E3E7E3] bg-white p-5 sm:p-6 dark:border-[#23332D] dark:bg-[#141F1B]">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#18221E] dark:text-[#EDF2EF]">আইন নির্বাচন</label>
            <select
              value={lawFilter}
              onChange={(e) => setLawFilter(e.target.value as LawId | 'all')}
              className="min-h-[44px] w-full rounded-xl border border-[#D4DCD7] bg-[#F8F9F6] px-3 text-sm text-[#18221E] dark:border-[#2E4039] dark:bg-[#0D1412] dark:text-[#EDF2EF]"
            >
              <option value="all">সকল আইন (পূর্ণাঙ্গ মডেল টেস্ট)</option>
              {ALL_LAWS.map((law) => (
                <option key={law.id} value={law.id}>
                  {law.nameBn}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#18221E] dark:text-[#EDF2EF]">কঠিন্য স্তর</label>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as Difficulty | 'all')}
              className="min-h-[44px] w-full rounded-xl border border-[#D4DCD7] bg-[#F8F9F6] px-3 text-sm text-[#18221E] dark:border-[#2E4039] dark:bg-[#0D1412] dark:text-[#EDF2EF]"
            >
              <option value="all">সকল স্তর (মিশ্র)</option>
              <option value="easy">সহজ</option>
              <option value="medium">মধ্যম</option>
              <option value="hard">কঠিন</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#18221E] dark:text-[#EDF2EF]">
              প্রশ্ন সংখ্যা (উপলব্ধ: {toBnNum(availablePool.length)}টি)
            </label>
            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="min-h-[44px] w-full rounded-xl border border-[#D4DCD7] bg-[#F8F9F6] px-3 text-sm text-[#18221E] dark:border-[#2E4039] dark:bg-[#0D1412] dark:text-[#EDF2EF]"
            >
              {[10, 15, 20, 40, 60, 100].map((num) => (
                <option key={num} value={num}>
                  {toBnNum(num)}টি প্রশ্ন
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#18221E] dark:text-[#EDF2EF]">পরীক্ষার সময়</label>
            <select
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="min-h-[44px] w-full rounded-xl border border-[#D4DCD7] bg-[#F8F9F6] px-3 text-sm text-[#18221E] dark:border-[#2E4039] dark:bg-[#0D1412] dark:text-[#EDF2EF]"
            >
              {[10, 15, 20, 30, 45, 60].map((min) => (
                <option key={min} value={min}>
                  {toBnNum(min)} মিনিট
                </option>
              ))}
            </select>
          </div>
        </div>

        <label className="mt-4 flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm text-[#18221E] dark:text-[#EDF2EF]">
          <input
            type="checkbox"
            checked={negativeMarking}
            onChange={(e) => setNegativeMarking(e.target.checked)}
            className="h-4 w-4 rounded accent-[#0B4F3A]"
          />
          <span>নেগেটিভ মার্কিং চালু রাখুন (প্রতিটি ভুল উত্তরে ০.২৫ নম্বর কাটা হবে)</span>
        </label>

        <button
          type="button"
          disabled={availablePool.length === 0}
          onClick={startExam}
          className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0B4F3A] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#083B2B] disabled:opacity-40 sm:w-auto dark:bg-[#1E7E5F] dark:hover:bg-[#18684E]"
        >
          <Play className="h-4 w-4" />
          <span>মডেল টেস্ট শুরু করুন</span>
        </button>
      </div>
    </div>
  );
}
