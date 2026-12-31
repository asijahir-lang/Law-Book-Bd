import { Bookmark, CheckCircle2, FileText, RotateCcw, Search, XCircle } from 'lucide-react';
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_LAWS,
  ALL_MCQS,
  DIFFICULTY_LABELS,
  LAW_BY_ID,
  toBnNum,
  type Difficulty,
  type LawId,
  type LawMeta,
} from '../../data';

interface McqPracticeViewProps {
  selectedLawId: LawId | 'all';
  onChangeLaw: (lawId: LawId | 'all') => void;
  globalSearch: string;
  attemptMap: Record<string, { selected: number; correct: boolean }>;
  bookmarkedIds: string[];
  onAnswerMcq: (mcqId: string, selectedIndex: number, isCorrect: boolean) => void;
  onResetAttempts: () => void;
  onToggleBookmark: (id: string) => void;
  onOpenPdf: (law: LawMeta, page?: number) => void;
}

const OPTION_LABELS = ['ক', 'খ', 'গ', 'ঘ'];

export function McqPracticeView({
  selectedLawId,
  onChangeLaw,
  globalSearch,
  attemptMap,
  bookmarkedIds,
  onAnswerMcq,
  onResetAttempts,
  onToggleBookmark,
  onOpenPdf,
}: McqPracticeViewProps) {
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [localQuery, setLocalQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unanswered' | 'wrong'>('all');
  const [visibleCount, setVisibleCount] = useState(25);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);
  const rawQuery = (localQuery || globalSearch).trim().toLowerCase();
  const effectiveQuery = useDeferredValue(rawQuery);

  useEffect(() => {
    setVisibleCount(25);
  }, [selectedLawId, difficulty, statusFilter, effectiveQuery]);

  const filtered = useMemo(() => {
    return ALL_MCQS.filter((q) => {
      if (selectedLawId !== 'all' && q.lawId !== selectedLawId) return false;
      if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
      const attempt = attemptMap[q.id];
      if (statusFilter === 'unanswered' && attempt) return false;
      if (statusFilter === 'wrong' && (!attempt || attempt.correct)) return false;
      if (!effectiveQuery) return true;
      return (
        q.question.toLowerCase().includes(effectiveQuery) ||
        q.sectionRef.toLowerCase().includes(effectiveQuery) ||
        q.explanation.toLowerCase().includes(effectiveQuery) ||
        LAW_BY_ID[q.lawId].nameBn.toLowerCase().includes(effectiveQuery)
      );
    });
  }, [selectedLawId, difficulty, statusFilter, attemptMap, effectiveQuery]);

  const visibleItems = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);
  const hasMore = visibleCount < filtered.length;

  useEffect(() => {
    if (!hasMore) return;
    const node = sentinelRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleCount((prev) => prev + 25);
        }
      },
      { rootMargin: '600px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, filtered.length]);

  const { attemptedCount, correctCount, wrongCount } = useMemo(() => {
    const entries = Object.values(attemptMap);
    let correct = 0;
    for (let i = 0; i < entries.length; i++) {
      if (entries[i].correct) correct++;
    }
    return {
      attemptedCount: entries.length,
      correctCount: correct,
      wrongCount: entries.length - correct,
    };
  }, [attemptMap]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-serif-bn text-xl font-bold text-[#18221E] sm:text-2xl dark:text-[#EDF2EF]">
            ৬. MCQ প্রস্তুতি ({toBnNum(ALL_MCQS.length)}টি প্রশ্ন)
          </h1>
          <p className="text-sm text-[#596861] dark:text-[#98A8A0]">
            প্রতিটি প্রশ্নে ৪টি অপশন, সঠিক উত্তরের ব্যাখ্যা এবং সংশ্লিষ্ট ধারা বা তফসিলের রেফারেন্স যুক্ত আছে।
          </p>
        </div>

        <button
          type="button"
          onClick={onResetAttempts}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#D4DCD7] px-3 text-xs font-medium text-[#596861] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#98A8A0] dark:hover:bg-[#1D2C26]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>উত্তর রিসেট করুন</span>
        </button>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-[#E3E7E3] bg-white p-3.5 dark:border-[#23332D] dark:bg-[#141F1B]">
          <div className="font-mono-num text-xl font-bold text-[#18221E] dark:text-[#EDF2EF]">
            {toBnNum(attemptedCount)}/{toBnNum(ALL_MCQS.length)}
          </div>
          <div className="text-xs text-[#596861] dark:text-[#98A8A0]">উত্তর দেওয়া হয়েছে</div>
        </div>
        <div className="rounded-xl border border-[#E3E7E3] bg-white p-3.5 dark:border-[#23332D] dark:bg-[#141F1B]">
          <div className="font-mono-num text-xl font-bold text-[#0B4F3A] dark:text-[#34A882]">
            {toBnNum(correctCount)}
          </div>
          <div className="text-xs text-[#596861] dark:text-[#98A8A0]">সঠিক উত্তর</div>
        </div>
        <div className="rounded-xl border border-[#E3E7E3] bg-white p-3.5 dark:border-[#23332D] dark:bg-[#141F1B]">
          <div className="font-mono-num text-xl font-bold text-[#B42318] dark:text-[#F97066]">
            {toBnNum(wrongCount)}
          </div>
          <div className="text-xs text-[#596861] dark:text-[#98A8A0]">ভুল উত্তর</div>
        </div>
      </div>

      {/* Filter Box */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]">
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7A72]" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="প্রশ্ন বা ধারা খুঁজুন..."
              className="min-h-[44px] w-full rounded-xl border border-[#D4DCD7] bg-[#F8F9F6] pl-9 pr-3 text-sm text-[#18221E] outline-none focus:border-[#0B4F3A] dark:border-[#2E4039] dark:bg-[#0D1412] dark:text-[#EDF2EF] dark:focus:border-[#34A882]"
            />
          </div>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty | 'all')}
            aria-label="কঠিন্য স্তর"
            className="min-h-[44px] rounded-xl border border-[#D4DCD7] bg-[#F8F9F6] px-3 text-sm text-[#18221E] outline-none focus:border-[#0B4F3A] dark:border-[#2E4039] dark:bg-[#0D1412] dark:text-[#EDF2EF]"
          >
            <option value="all">সকল স্তর</option>
            <option value="easy">সহজ</option>
            <option value="medium">মধ্যম</option>
            <option value="hard">কঠিন</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | 'unanswered' | 'wrong')}
            aria-label="অবস্থা"
            className="min-h-[44px] rounded-xl border border-[#D4DCD7] bg-[#F8F9F6] px-3 text-sm text-[#18221E] outline-none focus:border-[#0B4F3A] dark:border-[#2E4039] dark:bg-[#0D1412] dark:text-[#EDF2EF]"
          >
            <option value="all">সকল প্রশ্ন</option>
            <option value="unanswered">অনুত্তরিত</option>
            <option value="wrong">ভুল হওয়া প্রশ্ন</option>
          </select>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => onChangeLaw('all')}
            className={`min-h-[38px] shrink-0 rounded-lg border px-3 text-xs font-medium ${
              selectedLawId === 'all'
                ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white dark:border-[#1E7E5F] dark:bg-[#1E7E5F]'
                : 'border-[#E3E7E3] text-[#4C5B54] hover:bg-[#F3F6F3] dark:border-[#23332D] dark:text-[#A6B5AE] dark:hover:bg-[#1D2C26]'
            }`}
          >
            সকল আইন
          </button>
          {ALL_LAWS.map((law) => (
            <button
              key={law.id}
              type="button"
              onClick={() => onChangeLaw(law.id)}
              className={`min-h-[38px] shrink-0 rounded-lg border px-3 text-xs font-medium ${
                selectedLawId === law.id
                  ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white dark:border-[#1E7E5F] dark:bg-[#1E7E5F]'
                  : 'border-[#E3E7E3] text-[#4C5B54] hover:bg-[#F3F6F3] dark:border-[#23332D] dark:text-[#A6B5AE] dark:hover:bg-[#1D2C26]'
              }`}
            >
              {law.shortName}
            </button>
          ))}
        </div>
      </div>

      {/* MCQ List */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E3E7E3] bg-white p-8 text-center text-sm text-[#596861] dark:border-[#23332D] dark:bg-[#141F1B] dark:text-[#98A8A0]">
          কোনো প্রশ্ন পাওয়া যায়নি। ফিল্টার পরিবর্তন করে আবার দেখুন।
        </div>
      ) : (
        <div className="space-y-4">
          {visibleItems.map((q, idx) => {
            const law = LAW_BY_ID[q.lawId];
            const attempt = attemptMap[q.id];
            const isBookmarked = bookmarkedSet.has(q.id);

            return (
              <article
                key={q.id}
                className="cv-auto rounded-2xl border border-[#E3E7E3] bg-white p-5 dark:border-[#23332D] dark:bg-[#141F1B]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="text-xs text-[#596861] dark:text-[#98A8A0]">
                    <span className="font-mono-num font-semibold text-[#0B4F3A] dark:text-[#34A882]">
                      প্রশ্ন {toBnNum(idx + 1)}
                    </span>
                    <span>
                      {' '}· {law.shortName} · {q.sectionRef} · {DIFFICULTY_LABELS[q.difficulty]}
                      {q.pdfPage > 0 ? ` · PDF পৃ. ${toBnNum(q.pdfPage)}` : ' · তফসিল/সংযুক্ত'}
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {q.pdfPage > 0 && (
                      <button
                        type="button"
                        onClick={() => onOpenPdf(law, q.pdfPage)}
                        aria-label="PDF পৃষ্ঠা"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4DCD7] text-[#596861] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#98A8A0]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      aria-label="বুকমার্ক"
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                        isBookmarked
                          ? 'border-[#9A7428] bg-[#FAF4E4] text-[#9A7428] dark:border-[#C99D4A] dark:bg-[#2A2416] dark:text-[#D4AB58]'
                          : 'border-[#D4DCD7] text-[#596861] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#98A8A0]'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                </div>

                <h2 className="mt-2 font-serif-bn text-base font-semibold leading-snug text-[#18221E] dark:text-[#EDF2EF]">
                  {q.question}
                </h2>

                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = attempt?.selected === optIdx;
                    const isCorrectOpt = q.correctIndex === optIdx;
                    let cls =
                      'border-[#DDE3DF] bg-[#F8F9F6] text-[#1F2C27] hover:border-[#0B4F3A] hover:bg-[#F0F6F3] dark:border-[#24342E] dark:bg-[#0E1613] dark:text-[#DCE5E0] dark:hover:border-[#34A882]';

                    if (attempt) {
                      if (isCorrectOpt) {
                        cls =
                          'border-[#0B4F3A] bg-[#E8F4EE] text-[#083B2B] dark:border-[#34A882] dark:bg-[#132C23] dark:text-[#B9ECDA]';
                      } else if (isSelected && !isCorrectOpt) {
                        cls =
                          'border-[#B42318] bg-[#FDECEC] text-[#7A271A] dark:border-[#F97066] dark:bg-[#2C1616] dark:text-[#FCD2CF]';
                      } else {
                        cls =
                          'border-[#E7ECE9] bg-[#F8F9F6] text-[#6B7A72] dark:border-[#202F29] dark:bg-[#0E1613] dark:text-[#7D8E86]';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => onAnswerMcq(q.id, optIdx, optIdx === q.correctIndex)}
                        className={`flex min-h-[46px] w-full items-center gap-2.5 rounded-xl border px-3.5 py-2 text-left text-sm transition-colors ${cls}`}
                      >
                        <span className="shrink-0 font-semibold">({OPTION_LABELS[optIdx]})</span>
                        <span className="flex-1">{opt}</span>
                        {attempt && isCorrectOpt && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                        {attempt && isSelected && !isCorrectOpt && <XCircle className="h-4 w-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {attempt && (
                  <div className="mt-3 rounded-xl border border-[#D7E6DF] bg-[#F2F8F5] p-3 text-xs leading-relaxed text-[#1C332B] dark:border-[#213B31] dark:bg-[#11211B] dark:text-[#D5EAE1]">
                    <span className="font-semibold">
                      {attempt.correct ? 'সঠিক উত্তর! ' : `ভুল উত্তর — সঠিক উত্তর (${OPTION_LABELS[q.correctIndex]}). `}
                    </span>
                    {q.explanation}
                  </div>
                )}
              </article>
            );
          })}

          {hasMore && (
            <div ref={sentinelRef} className="flex justify-center pt-1 pb-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 25)}
                className="min-h-[42px] rounded-xl border border-[#0B4F3A] bg-white px-5 text-xs font-semibold text-[#0B4F3A] transition-colors hover:bg-[#E9F3EE] dark:border-[#34A882] dark:bg-[#141F1B] dark:text-[#6EE0B8] dark:hover:bg-[#173027]"
              >
                আরও প্রশ্ন দেখুন ({toBnNum(filtered.length - visibleCount)} টি বাকি)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
