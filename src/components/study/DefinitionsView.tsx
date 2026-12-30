import { Bookmark, FileText, Search } from 'lucide-react';
import { useDeferredValue, useMemo, useState } from 'react';
import { ALL_DEFINITIONS, ALL_LAWS, LAW_BY_ID, toBnNum, type LawId, type LawMeta } from '../../data';

interface DefinitionsViewProps {
  selectedLawId: LawId | 'all';
  onChangeLaw: (lawId: LawId | 'all') => void;
  globalSearch: string;
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onOpenPdf: (law: LawMeta, page?: number) => void;
}

export function DefinitionsView({
  selectedLawId,
  onChangeLaw,
  globalSearch,
  bookmarkedIds,
  onToggleBookmark,
  onOpenPdf,
}: DefinitionsViewProps) {
  const [localQuery, setLocalQuery] = useState('');
  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);
  const rawQuery = (localQuery || globalSearch).trim().toLowerCase();
  const effectiveQuery = useDeferredValue(rawQuery);

  const filtered = useMemo(() => {
    return ALL_DEFINITIONS.filter((d) => {
      if (selectedLawId !== 'all' && d.lawId !== selectedLawId) return false;
      if (!effectiveQuery) return true;
      return (
        d.term.toLowerCase().includes(effectiveQuery) ||
        d.sectionRef.toLowerCase().includes(effectiveQuery) ||
        d.definition.toLowerCase().includes(effectiveQuery) ||
        d.simpleMeaning.toLowerCase().includes(effectiveQuery) ||
        LAW_BY_ID[d.lawId].nameBn.toLowerCase().includes(effectiveQuery)
      );
    });
  }, [selectedLawId, effectiveQuery]);

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="font-serif-bn text-xl font-bold text-[#18221E] sm:text-2xl dark:text-[#EDF2EF]">
          ৪. গুরুত্বপূর্ণ সংজ্ঞা ({toBnNum(ALL_DEFINITIONS.length)}টি)
        </h1>
        <p className="text-sm text-[#596861] dark:text-[#98A8A0]">
          সবগুলো আইনের গুরুত্বপূর্ণ সংজ্ঞাসমূহ ধারা নম্বর ও মূল PDF পৃষ্ঠাসহ সহজভাবে সাজানো হয়েছে।
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7A72]" />
          <input
            type="text"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="সংজ্ঞা খুঁজুন (যেমন: ডিক্রি, স্বীকারোক্তি, খুন, চুরি, মুচলেকা)..."
            className="min-h-[44px] w-full rounded-xl border border-[#D4DCD7] bg-[#F8F9F6] pl-9 pr-3 text-sm text-[#18221E] outline-none focus:border-[#0B4F3A] dark:border-[#2E4039] dark:bg-[#0D1412] dark:text-[#EDF2EF] dark:focus:border-[#34A882]"
          />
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
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {filtered.map((def) => {
          const law = LAW_BY_ID[def.lawId];
          const isBookmarked = bookmarkedSet.has(def.id);

          return (
            <article
              key={def.id}
              className="cv-auto flex flex-col rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs text-[#596861] dark:text-[#98A8A0]">
                    <span className="font-semibold text-[#0B4F3A] dark:text-[#34A882]">{law.shortName}</span>
                    <span> · {def.sectionRef} · পৃষ্ঠা {toBnNum(def.pdfPage)}</span>
                  </div>
                  <h2 className="mt-0.5 font-serif-bn text-base font-bold text-[#18221E] dark:text-[#EDF2EF]">
                    {def.term}
                  </h2>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onOpenPdf(law, def.pdfPage)}
                    aria-label="PDF পৃষ্ঠা দেখুন"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4DCD7] text-[#596861] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#98A8A0] dark:hover:bg-[#1D2C26]"
                  >
                    <FileText className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(def.id)}
                    aria-label="বুকমার্ক"
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                      isBookmarked
                        ? 'border-[#9A7428] bg-[#FAF4E4] text-[#9A7428] dark:border-[#C99D4A] dark:bg-[#2A2416] dark:text-[#D4AB58]'
                        : 'border-[#D4DCD7] text-[#596861] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#98A8A0] dark:hover:bg-[#1D2C26]'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>

              <p className="mt-2.5 font-serif-bn text-sm leading-relaxed text-[#25332D] dark:text-[#DDE6E1]">
                {def.definition}
              </p>

              <p className="mt-2 border-t border-[#EBF0EC] pt-2 text-xs leading-relaxed text-[#0B4F3A] dark:border-[#23332D] dark:text-[#86C9AE]">
                <strong>সহজ অর্থ:</strong> {def.simpleMeaning}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
