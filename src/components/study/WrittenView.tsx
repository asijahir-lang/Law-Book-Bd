import { Bookmark, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ALL_LAWS, ALL_WRITTEN, LAW_BY_ID, toBnNum, type LawId, type LawMeta } from '../../data';

interface WrittenViewProps {
  selectedLawId: LawId | 'all';
  onChangeLaw: (lawId: LawId | 'all') => void;
  globalSearch: string;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onOpenPdf: (law: LawMeta, page?: number) => void;
}

export function WrittenView({
  selectedLawId,
  onChangeLaw,
  globalSearch,
  bookmarkedIds,
  onToggleBookmark,
  onOpenPdf,
}: WrittenViewProps) {
  const [openIds, setOpenIds] = useState<string[]>([ALL_WRITTEN[0]?.id || '']);
  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);
  const query = globalSearch.trim().toLowerCase();

  const filtered = useMemo(() => {
    return ALL_WRITTEN.filter((w) => {
      if (selectedLawId !== 'all' && w.lawId !== selectedLawId) return false;
      if (!query) return true;
      return (
        w.question.toLowerCase().includes(query) ||
        w.sectionRef.toLowerCase().includes(query) ||
        w.modelAnswer.toLowerCase().includes(query) ||
        LAW_BY_ID[w.lawId].nameBn.toLowerCase().includes(query)
      );
    });
  }, [selectedLawId, query]);

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="font-serif-bn text-xl font-bold text-[#18221E] sm:text-2xl dark:text-[#EDF2EF]">
          ৭. লিখিত পরীক্ষা ({toBnNum(ALL_WRITTEN.length)}টি মডেল উত্তর)
        </h1>
        <p className="text-sm text-[#596861] dark:text-[#98A8A0]">
          বার কাউন্সিল লিখিত পরীক্ষার জন্য কাঠামোবদ্ধ রূপরেখা ও ধারা-উল্লেখিত মডেল উত্তর।
        </p>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => onChangeLaw('all')}
          className={`min-h-[38px] shrink-0 rounded-lg border px-3 text-xs font-medium ${
            selectedLawId === 'all'
              ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white dark:border-[#1E7E5F] dark:bg-[#1E7E5F]'
              : 'border-[#E3E7E3] bg-white text-[#4C5B54] dark:border-[#23332D] dark:bg-[#141F1B] dark:text-[#A6B5AE]'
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
                : 'border-[#E3E7E3] bg-white text-[#4C5B54] dark:border-[#23332D] dark:bg-[#141F1B] dark:text-[#A6B5AE]'
            }`}
          >
            {law.shortName}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((item, idx) => {
          const law = LAW_BY_ID[item.lawId];
          const isOpen = openIds.includes(item.id);
          const isBookmarked = bookmarkedSet.has(item.id);

          return (
            <article
              key={item.id}
              className="cv-auto rounded-2xl border border-[#E3E7E3] bg-white p-5 dark:border-[#23332D] dark:bg-[#141F1B]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="text-xs text-[#596861] dark:text-[#98A8A0]">
                  <span className="font-mono-num font-semibold text-[#0B4F3A] dark:text-[#34A882]">
                    প্রশ্ন {toBnNum(idx + 1)}
                  </span>
                  <span> · {law.shortName} · {item.sectionRef} · নম্বর: {toBnNum(item.marks)} · PDF পৃ. {toBnNum(item.pdfPage)}</span>
                  {item.isImportant && <span className="font-medium text-[#9A7428] dark:text-[#D4AB58]"> · গুরুত্বপূর্ণ</span>}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onOpenPdf(law, item.pdfPage)}
                    aria-label="PDF পৃষ্ঠা"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4DCD7] text-[#596861] dark:border-[#2E4039] dark:text-[#98A8A0]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(item.id)}
                    aria-label="বুকমার্ক"
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                      isBookmarked
                        ? 'border-[#9A7428] bg-[#FAF4E4] text-[#9A7428] dark:border-[#C99D4A] dark:bg-[#2A2416] dark:text-[#D4AB58]'
                        : 'border-[#D4DCD7] text-[#596861] dark:border-[#2E4039] dark:text-[#98A8A0]'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>

              <h2 className="mt-2 font-serif-bn text-lg font-bold leading-snug text-[#18221E] dark:text-[#EDF2EF]">
                {item.question}
              </h2>

              <div className="mt-3 rounded-xl bg-[#F8F9F6] p-3 dark:bg-[#0F1714]">
                <div className="mb-1 text-xs font-semibold text-[#596861] dark:text-[#98A8A0]">
                  উত্তরের রূপরেখা
                </div>
                <ul className="space-y-1 text-xs leading-relaxed text-[#35443D] dark:text-[#C5D1CB]">
                  {item.answerOutline.map((point, i) => (
                    <li key={i}>
                      {toBnNum(i + 1)}. {point}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => toggleOpen(item.id)}
                className="mt-3 inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#0B4F3A] px-3.5 text-xs font-medium text-[#0B4F3A] transition-colors hover:bg-[#EFF5F1] dark:border-[#34A882] dark:text-[#34A882] dark:hover:bg-[#132C23]"
              >
                <span>{isOpen ? 'মডেল উত্তর লুকান' : 'পূর্ণাঙ্গ মডেল উত্তর দেখুন'}</span>
                {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {isOpen && (
                <div className="mt-3 rounded-xl border border-[#D7E6DF] bg-[#F2F8F5] p-4 dark:border-[#213B31] dark:bg-[#11211B]">
                  <div className="mb-1.5 text-xs font-semibold text-[#0B4F3A] dark:text-[#34A882]">
                    মডেল উত্তর
                  </div>
                  <p className="font-serif-bn text-sm leading-relaxed text-[#1C332B] dark:text-[#D5EAE1]">
                    {item.modelAnswer}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
