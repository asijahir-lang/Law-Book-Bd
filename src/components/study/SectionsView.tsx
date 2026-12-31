import { AlertTriangle, Bookmark, Check, FileText, Search } from 'lucide-react';
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  ALL_LAWS,
  ALL_SECTIONS,
  IMPORTANT_SECTIONS,
  LAW_BY_ID,
  toBnNum,
  type LawId,
  type LawMeta,
} from '../../data';

interface SectionsViewProps {
  mode: 'sections' | 'explanations' | 'important';
  selectedLawId: LawId | 'all';
  onChangeLaw: (lawId: LawId | 'all') => void;
  globalSearch: string;
  readSectionIds: string[];
  bookmarkedIds: string[];
  onToggleRead: (sectionId: string) => void;
  onToggleBookmark: (id: string) => void;
  onOpenPdf: (law: LawMeta, page?: number) => void;
}

export function SectionsView({
  mode,
  selectedLawId,
  onChangeLaw,
  globalSearch,
  readSectionIds,
  bookmarkedIds,
  onToggleRead,
  onToggleBookmark,
  onOpenPdf,
}: SectionsViewProps) {
  const [localQuery, setLocalQuery] = useState('');
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [visibleCount, setVisibleCount] = useState(30);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const readSet = useMemo(() => new Set(readSectionIds), [readSectionIds]);
  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const rawQuery = (localQuery || globalSearch).trim().toLowerCase();
  const effectiveQuery = useDeferredValue(rawQuery);

  const heading =
    mode === 'explanations'
      ? '৩. সহজ বাংলা ব্যাখ্যা'
      : mode === 'important'
        ? '৫. গুরুত্বপূর্ণ প্রশ্ন ও পরীক্ষামুখী ধারাসমূহ'
        : '২. আইনভিত্তিক ধারা';

  const subtitle =
    mode === 'explanations'
      ? 'প্রতিটি কঠিন আইনি ধারার সহজ ও নির্ভুল বাংলা ব্যাখ্যা, উদাহরণ ও মূল পয়েন্ট একসাথে পড়ুন।'
      : mode === 'important'
        ? 'বার কাউন্সিল প্রিলি, লিখিত ও ভাইভায় সবচেয়ে বেশি আসে এমন বাছাইকৃত গুরুত্বপূর্ণ ধারাসমূহ।'
        : 'মূল PDF-এর আইনি ভাষা এবং সহজ বাংলা ব্যাখ্যা স্পষ্টভাবে আলাদা করে সাজানো হয়েছে।';

  useEffect(() => {
    setVisibleCount(30);
  }, [mode, selectedLawId, onlyUnread, effectiveQuery]);

  const filtered = useMemo(() => {
    const base = mode === 'important' ? IMPORTANT_SECTIONS : ALL_SECTIONS;
    return base.filter((sec) => {
      if (selectedLawId !== 'all' && sec.lawId !== selectedLawId) return false;
      if (onlyUnread && readSet.has(sec.id)) return false;
      if (!effectiveQuery) return true;
      return (
        sec.number.toLowerCase().includes(effectiveQuery) ||
        sec.title.toLowerCase().includes(effectiveQuery) ||
        sec.chapter.toLowerCase().includes(effectiveQuery) ||
        sec.originalProvision.toLowerCase().includes(effectiveQuery) ||
        sec.simpleExplanation.toLowerCase().includes(effectiveQuery) ||
        LAW_BY_ID[sec.lawId].nameBn.toLowerCase().includes(effectiveQuery)
      );
    });
  }, [mode, selectedLawId, onlyUnread, readSet, effectiveQuery]);

  const visibleItems = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);
  const hasMore = visibleCount < filtered.length;

  useEffect(() => {
    if (!hasMore) return;
    const node = sentinelRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisibleCount((prev) => prev + 30);
        }
      },
      { rootMargin: '600px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, filtered.length]);

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="font-serif-bn text-xl font-bold text-[#18221E] sm:text-2xl dark:text-[#EDF2EF]">
          {heading}
        </h1>
        <p className="text-sm text-[#596861] dark:text-[#98A8A0]">{subtitle}</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7A72]" />
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="ধারা নম্বর, শিরোনাম বা শব্দ খুঁজুন (যেমন: ধারা ৩, খুন, রিট)..."
              className="min-h-[44px] w-full rounded-xl border border-[#D4DCD7] bg-[#F8F9F6] pl-9 pr-3 text-sm text-[#18221E] outline-none transition-colors focus:border-[#0B4F3A] dark:border-[#2E4039] dark:bg-[#0D1412] dark:text-[#EDF2EF] dark:focus:border-[#34A882]"
            />
          </div>

          <button
            type="button"
            onClick={() => setOnlyUnread((v) => !v)}
            className={`min-h-[44px] shrink-0 rounded-xl border px-3.5 text-xs font-medium transition-colors ${
              onlyUnread
                ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white dark:border-[#1E7E5F] dark:bg-[#1E7E5F]'
                : 'border-[#D4DCD7] text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]'
            }`}
          >
            শুধু অপঠিত দেখুন
          </button>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => onChangeLaw('all')}
            className={`min-h-[38px] shrink-0 rounded-lg border px-3 text-xs font-medium transition-colors ${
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
              className={`min-h-[38px] shrink-0 rounded-lg border px-3 text-xs font-medium transition-colors ${
                selectedLawId === law.id
                  ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white dark:border-[#1E7E5F] dark:bg-[#1E7E5F]'
                  : 'border-[#E3E7E3] text-[#4C5B54] hover:bg-[#F3F6F3] dark:border-[#23332D] dark:text-[#A6B5AE] dark:hover:bg-[#1D2C26]'
              }`}
            >
              {law.shortName}
            </button>
          ))}
        </div>

        <div className="text-xs text-[#596861] dark:text-[#98A8A0]">
          মোট ফলাফল: <span className="font-mono-num font-semibold">{toBnNum(filtered.length)}</span> টি ধারা/বিধান
        </div>
      </div>

      {/* Section Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E3E7E3] bg-white p-8 text-center text-sm text-[#596861] dark:border-[#23332D] dark:bg-[#141F1B] dark:text-[#98A8A0]">
          এই ফিল্টারে কোনো ধারা পাওয়া যায়নি। অন্য শব্দ বা আইন নির্বাচন করুন।
        </div>
      ) : (
        <div className="space-y-4">
          {visibleItems.map((sec) => {
            const law = LAW_BY_ID[sec.lawId];
            const isRead = readSet.has(sec.id);
            const isBookmarked = bookmarkedSet.has(sec.id);

            return (
              <article
                key={sec.id}
                className="cv-auto rounded-2xl border border-[#E3E7E3] bg-white p-5 dark:border-[#23332D] dark:bg-[#141F1B]"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#596861] dark:text-[#98A8A0]">
                      <span className="font-semibold text-[#0B4F3A] dark:text-[#34A882]">
                        {law.shortName}
                      </span>
                      <span>·</span>
                      <span>{sec.chapter}</span>
                      <span>·</span>
                      <span className="font-mono-num">
                        {sec.pdfPage > 0 ? `PDF পৃষ্ঠা ${toBnNum(sec.pdfPage)}` : 'তফসিল ১ · সংযুক্ত'}
                      </span>
                      {sec.isImportant && (
                        <>
                          <span>·</span>
                          <span className="font-medium text-[#9A7428] dark:text-[#D4AB58]">গুরুত্বপূর্ণ</span>
                        </>
                      )}
                    </div>
                    <h2 className="font-serif-bn text-lg font-bold text-[#18221E] dark:text-[#EDF2EF]">
                      <span className="mr-2 font-mono-num text-[#0B4F3A] dark:text-[#34A882]">
                        {sec.number}:
                      </span>
                      {sec.title}
                    </h2>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {sec.pdfPage > 0 && (
                      <button
                        type="button"
                        onClick={() => onOpenPdf(law, sec.pdfPage)}
                        className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-[#D4DCD7] px-2.5 text-xs font-medium text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]"
                        title="মূল PDF পৃষ্ঠা দেখুন"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">পৃষ্ঠা {toBnNum(sec.pdfPage)}</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(sec.id)}
                      aria-label="বুকমার্ক করুন"
                      className={`inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border transition-colors ${
                        isBookmarked
                          ? 'border-[#9A7428] bg-[#FAF4E4] text-[#9A7428] dark:border-[#C99D4A] dark:bg-[#2A2416] dark:text-[#D4AB58]'
                          : 'border-[#D4DCD7] text-[#596861] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#98A8A0] dark:hover:bg-[#1D2C26]'
                      }`}
                    >
                      <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleRead(sec.id)}
                      className={`inline-flex min-h-[38px] items-center gap-1 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                        isRead
                          ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white dark:border-[#1E7E5F] dark:bg-[#1E7E5F]'
                          : 'border-[#D4DCD7] text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>{isRead ? 'পড়া হয়েছে' : 'পড়া চিহ্নিত'}</span>
                    </button>
                  </div>
                </div>

                {/* Separated Original Legal Text vs Simple Bengali Explanation */}
                <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
                  {mode !== 'explanations' && (
                    <div className="rounded-xl border border-[#E6EAE6] bg-[#F8F9F6] p-3.5 dark:border-[#24342E] dark:bg-[#0F1714]">
                      <div className="mb-1.5 text-[11px] font-semibold tracking-wide text-[#596861] dark:text-[#98A8A0]">
                        মূল আইনি ভাষা ও বিবরণ (PDF সোর্স)
                      </div>
                      <p className="font-serif-bn text-sm leading-relaxed text-[#1F2C27] dark:text-[#E2EAE6]">
                        {sec.originalProvision}
                      </p>
                    </div>
                  )}

                  <div
                    className={`rounded-xl border border-[#D7E6DF] bg-[#F2F8F5] p-3.5 dark:border-[#213B31] dark:bg-[#11211B] ${
                      mode === 'explanations' ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <div className="mb-1.5 text-[11px] font-semibold tracking-wide text-[#0B4F3A] dark:text-[#34A882]">
                      সহজ বাংলা ব্যাখ্যা
                    </div>
                    <p className="text-sm leading-relaxed text-[#1C332B] dark:text-[#D5EAE1]">
                      {sec.simpleExplanation}
                    </p>
                    {sec.example && (
                      <p className="mt-2 border-t border-[#D7E6DF] pt-2 text-xs leading-relaxed text-[#2C4F43] dark:border-[#213B31] dark:text-[#A9D1C0]">
                        <strong>উদাহরণ:</strong> {sec.example}
                      </p>
                    )}
                  </div>
                </div>

                {/* Key Points & Penalty/Limit */}
                {(sec.penaltyOrLimit || (sec.keyPoints && sec.keyPoints.length > 0)) && (
                  <div className="mt-3 space-y-1.5 text-xs text-[#425049] dark:text-[#B4C2BB]">
                    {sec.penaltyOrLimit && (
                      <p className="font-medium text-[#9A7428] dark:text-[#D4AB58]">
                        সময়সীমা / দণ্ড: {sec.penaltyOrLimit}
                      </p>
                    )}
                    {sec.keyPoints && sec.keyPoints.length > 0 && (
                      <ul className="space-y-0.5">
                        {sec.keyPoints.map((kp, i) => (
                          <li key={i}>• {kp}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                {/* Honest Review Warning for Clipped/Ambiguous PDF Rows */}
                {sec.needsReview && sec.reviewNote && (
                  <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#E7DEC4] bg-[#FCF9F0] px-3 py-2 text-xs text-[#6E5620] dark:border-[#3F3620] dark:bg-[#1F1B10] dark:text-[#DFC78D]">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{sec.reviewNote}</span>
                  </div>
                )}
              </article>
            );
          })}

          {hasMore && (
            <div ref={sentinelRef} className="flex justify-center pt-1 pb-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 30)}
                className="min-h-[42px] rounded-xl border border-[#0B4F3A] bg-white px-5 text-xs font-semibold text-[#0B4F3A] transition-colors hover:bg-[#E9F3EE] dark:border-[#34A882] dark:bg-[#141F1B] dark:text-[#6EE0B8] dark:hover:bg-[#173027]"
              >
                আরও দেখুন ({toBnNum(filtered.length - visibleCount)} টি বাকি)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
