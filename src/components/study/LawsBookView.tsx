import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Download,
  ExternalLink,
  FileText,
  Lightbulb,
  Search,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BOOK_THEMES, LawBookIcon } from './LawBookIcon';
import {
  ALL_DEFINITIONS,
  ALL_LAWS,
  ALL_MCQS,
  ALL_SECTIONS,
  ALL_VIVA,
  ALL_WRITTEN,
  SECTIONS_BY_LAW,
  getLawSectionCounts,
  toBnNum,
  type AppSection,
  type LawDefinition,
  type LawId,
  type LawMeta,
  type LawSectionEntry,
} from '../../data';

interface LawsBookViewProps {
  openBookId: LawId | null;
  onOpenBook: (lawId: LawId | null) => void;
  selectedChapter: string;
  onChangeChapter: (chapter: string) => void;
  expandedBookItemId: string | null;
  onOpenBookItem: (itemId: string | null) => void;
  bulkCollapseSignal?: number;
  onBulkExpandChange?: (active: boolean) => void;
  readSectionIds: string[];
  bookmarkedIds: string[];
  onToggleRead: (sectionId: string) => void;
  onToggleBookmark: (id: string) => void;
  onSelectLaw: (lawId: LawId, target: AppSection) => void;
  onOpenPdf: (law: LawMeta, page?: number) => void;
}



export function LawsBookView({
  openBookId,
  onOpenBook,
  selectedChapter,
  onChangeChapter,
  expandedBookItemId,
  onOpenBookItem,
  bulkCollapseSignal = 0,
  onBulkExpandChange,
  readSectionIds,
  bookmarkedIds,
  onToggleRead,
  onToggleBookmark,
  onSelectLaw,
  onOpenPdf,
}: LawsBookViewProps) {
  const [showInlinePdf, setShowInlinePdf] = useState(false);
  const [showMetaInfo, setShowMetaInfo] = useState(false);
  const [bulkExpandedIds, setBulkExpandedIds] = useState<string[]>([]);
  const [insideQuery, setInsideQuery] = useState('');

  useEffect(() => {
    setInsideQuery('');
    setBulkExpandedIds([]);
    setShowMetaInfo(false);
    setShowInlinePdf(false);
  }, [openBookId]);

  useEffect(() => {
    if (bulkCollapseSignal > 0) {
      setBulkExpandedIds([]);
    }
  }, [bulkCollapseSignal]);

  useEffect(() => {
    onBulkExpandChange?.(bulkExpandedIds.length > 0);
  }, [bulkExpandedIds.length, onBulkExpandChange]);

  const activeBook = useMemo(
    () => (openBookId ? ALL_LAWS.find((l) => l.id === openBookId) || null : null),
    [openBookId]
  );

  const readSet = useMemo(() => new Set(readSectionIds), [readSectionIds]);
  const bookmarkedSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds]);

  const bookSections = useMemo(
    () => (activeBook ? SECTIONS_BY_LAW[activeBook.id] : []),
    [activeBook]
  );

  const bookDefinitions = useMemo(
    () => (activeBook ? ALL_DEFINITIONS.filter((d) => d.lawId === activeBook.id) : []),
    [activeBook]
  );

  const query = insideQuery.trim().toLowerCase();

  const filteredDefs = useMemo(() => {
    if (!query) return bookDefinitions;
    return bookDefinitions.filter(
      (d) =>
        d.term.toLowerCase().includes(query) ||
        d.sectionRef.toLowerCase().includes(query) ||
        d.definition.toLowerCase().includes(query) ||
        d.simpleMeaning.toLowerCase().includes(query)
    );
  }, [bookDefinitions, query]);

  const chapters = useMemo(() => {
    const filteredSecs = query
      ? bookSections.filter(
          (s) =>
            s.number.toLowerCase().includes(query) ||
            s.title.toLowerCase().includes(query) ||
            s.chapter.toLowerCase().includes(query) ||
            s.originalProvision.toLowerCase().includes(query) ||
            s.simpleExplanation.toLowerCase().includes(query)
        )
      : bookSections;

    const groups: Array<{ chapter: string; items: LawSectionEntry[] }> = [];
    const indexMap = new Map<string, number>();

    filteredSecs.forEach((sec) => {
      const existingIdx = indexMap.get(sec.chapter);
      if (existingIdx !== undefined) {
        groups[existingIdx].items.push(sec);
      } else {
        indexMap.set(sec.chapter, groups.length);
        groups.push({ chapter: sec.chapter, items: [sec] });
      }
    });

    return groups;
  }, [bookSections, query]);

  const allBookChapters = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    bookSections.forEach((sec) => {
      if (!seen.has(sec.chapter)) {
        seen.add(sec.chapter);
        list.push(sec.chapter);
      }
    });
    return list;
  }, [bookSections]);

  const showDefinitions =
    filteredDefs.length > 0 && (selectedChapter === 'all' || selectedChapter === '__defs__');

  const visibleChapters = useMemo(() => {
    if (selectedChapter === '__defs__') return [];
    if (selectedChapter === 'all') return chapters;
    return chapters.filter((g) => g.chapter === selectedChapter);
  }, [chapters, selectedChapter]);

  const isItemExpanded = (id: string) =>
    expandedBookItemId === id || bulkExpandedIds.includes(id);

  const toggleExpand = (id: string) => {
    if (expandedBookItemId === id) {
      onOpenBookItem(null);
      return;
    }
    if (bulkExpandedIds.includes(id)) {
      setBulkExpandedIds((prev) => prev.filter((x) => x !== id));
      return;
    }
    onOpenBookItem(id);
  };

  const handleOpenBook = (lawId: LawId) => {
    setInsideQuery('');
    setBulkExpandedIds([]);
    setShowMetaInfo(false);
    setShowInlinePdf(false);
    onOpenBook(lawId);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  // ==================== INSIDE BOOK VIEW ====================
  if (activeBook) {
    const counts = getLawSectionCounts(activeBook.id);
    const readInBook = bookSections.filter((s) => readSet.has(s.id)).length;
    const progressPct =
      bookSections.length > 0 ? Math.round((readInBook / bookSections.length) * 100) : 0;

    const allVisibleIds = [
      ...(showDefinitions ? filteredDefs.map((d) => d.id) : []),
      ...visibleChapters.flatMap((c) => c.items.map((i) => i.id)),
    ];
    const allExpanded =
      allVisibleIds.length > 0 && allVisibleIds.every((id) => isItemExpanded(id));

    return (
      <div className="space-y-5">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => onOpenBook(null)}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D4DCD7] bg-white px-3.5 text-xs font-medium text-[#18221E] transition-colors hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>সকল বইয়ে ফিরে যান</span>
        </button>

        {/* Book Top Header Card */}
        <section className="overflow-hidden rounded-2xl border border-[#E3E7E3] bg-white dark:border-[#23332D] dark:bg-[#141F1B]">
          <div className="p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-center gap-3.5">
                <LawBookIcon lawId={activeBook.id} size="md" />
                <div className="min-w-0 space-y-1">
                  <div className="text-xs text-[#596861] dark:text-[#98A8A0]">
                    {activeBook.category} · {activeBook.actNumber}
                  </div>
                  <h1 className="font-serif-bn text-xl font-bold text-[#18221E] sm:text-2xl dark:text-[#EDF2EF]">
                    {activeBook.nameBn}
                  </h1>
                  <p className="text-xs text-[#6B7A72] dark:text-[#8E9F96]">{activeBook.nameEn}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onSelectLaw(activeBook.id, 'mcq')}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-[#D4DCD7] px-3 text-xs font-medium text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]"
                >
                  MCQ ({toBnNum(counts.mcqs)})
                </button>
                <button
                  type="button"
                  onClick={() => onSelectLaw(activeBook.id, 'written')}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-[#D4DCD7] px-3 text-xs font-medium text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]"
                >
                  লিখিত ({toBnNum(counts.written)})
                </button>
                <button
                  type="button"
                  onClick={() => onSelectLaw(activeBook.id, 'viva')}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-[#D4DCD7] px-3 text-xs font-medium text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]"
                >
                  ভাইভা ({toBnNum(counts.viva)})
                </button>
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#425049] dark:text-[#B4C2BB]">
              {activeBook.summary}
            </p>

            {/* Progress */}
            <div className="mt-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-[#596861] dark:text-[#98A8A0]">
                <span>{activeBook.totalSectionsLabel}</span>
                <span className="font-mono-num">
                  পড়া হয়েছে: {toBnNum(readInBook)}/{toBnNum(bookSections.length)} ({toBnNum(progressPct)}%)
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E9EEEA] dark:bg-[#22312B]">
                <div
                  className="h-full rounded-full bg-[#0B4F3A] transition-all dark:bg-[#34A882]"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Attached Original PDF Section right at the top of the book */}
          <div className="border-t border-[#E3E7E3] bg-[#F8F9F6] px-4 py-3 sm:px-6 dark:border-[#23332D] dark:bg-[#0F1714]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#18221E] dark:text-[#EDF2EF]">
                <FileText className="h-4 w-4 text-[#0B4F3A] dark:text-[#34A882]" />
                <span>সংযুক্ত মূল PDF ({toBnNum(activeBook.pageCount)} পৃষ্ঠা)</span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowInlinePdf((v) => !v)}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#0B4F3A] px-3 text-xs font-medium text-white hover:bg-[#083B2B] dark:bg-[#1E7E5F]"
                >
                  {showInlinePdf ? 'PDF ভাঁজ করুন' : 'PDF এখানে খুলুন'}
                  {showInlinePdf ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPdf(activeBook, 1)}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#D4DCD7] bg-white px-2.5 text-xs font-medium text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>পূর্ণ পর্দায়</span>
                </button>
                <a
                  href={activeBook.pdfPath}
                  download
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#D4DCD7] bg-white px-2.5 text-xs font-medium text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">ডাউনলোড</span>
                </a>
              </div>
            </div>

            {showInlinePdf && (
              <div className="mt-3 overflow-hidden rounded-xl border border-[#DCE3DF] bg-white dark:border-[#24342E] dark:bg-[#141F1B]">
                <iframe
                  src={`${activeBook.pdfPath}#page=1`}
                  title={`${activeBook.nameBn} সংযুক্ত PDF`}
                  className="h-[340px] w-full border-0 sm:h-[420px]"
                />
                <div className="border-t border-[#E8ECE8] px-3 py-1.5 text-[11px] text-[#596861] dark:border-[#23332D] dark:text-[#98A8A0]">
                  কোনো Android ব্রাউজারে ভেতরে PDF না দেখালে “পূর্ণ পর্দায়” বা “ডাউনলোড” বাটনে চাপুন।
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Structure Notes & Memory Tips Accordion */}
        <div className="overflow-hidden rounded-2xl border border-[#E3E7E3] bg-white dark:border-[#23332D] dark:bg-[#141F1B]">
          <button
            type="button"
            onClick={() => setShowMetaInfo((v) => !v)}
            className="flex min-h-[48px] w-full items-center justify-between gap-2 px-5 py-3 text-left text-sm font-semibold text-[#18221E] transition-colors hover:bg-[#F8F9F6] dark:text-[#EDF2EF] dark:hover:bg-[#1A2823]"
          >
            <span className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-[#9A7428] dark:text-[#D4AB58]" />
              <span>বইয়ের মূল কাঠামো ও মনে রাখার বৈজ্ঞানিক কৌশল</span>
            </span>
            {showMetaInfo ? (
              <ChevronUp className="h-4 w-4 text-[#596861]" />
            ) : (
              <ChevronDown className="h-4 w-4 text-[#596861]" />
            )}
          </button>

          {showMetaInfo && (
            <div className="space-y-3 border-t border-[#E8ECE8] px-5 py-4 dark:border-[#23332D]">
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#425049] dark:text-[#B4C2BB]">
                {activeBook.structureNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#0B4F3A] dark:bg-[#34A882]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>

              {activeBook.memoryTips && activeBook.memoryTips.length > 0 && (
                <div className="rounded-xl bg-[#FAF7EE] p-3.5 dark:bg-[#1D1B12]">
                  <div className="mb-1.5 text-xs font-semibold text-[#9A7428] dark:text-[#D4AB58]">
                    মনে রাখার কৌশল
                  </div>
                  <ul className="space-y-1 text-xs leading-relaxed text-[#5D4C25] dark:text-[#D8C59B]">
                    {activeBook.memoryTips.map((tip, idx) => (
                      <li key={idx}>• {tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Search & Expand All Controls */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7A72]" />
            <input
              type="text"
              value={insideQuery}
              onChange={(e) => setInsideQuery(e.target.value)}
              placeholder={`${activeBook.shortName}-এর ভেতরে ধারা, সংজ্ঞা বা বিষয় খুঁজুন...`}
              className="min-h-[44px] w-full rounded-xl border border-[#D4DCD7] bg-white pl-9 pr-3 text-sm text-[#18221E] outline-none focus:border-[#0B4F3A] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF] dark:focus:border-[#34A882]"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              if (allExpanded) {
                setBulkExpandedIds([]);
                if (expandedBookItemId) onOpenBookItem(null);
              } else {
                setBulkExpandedIds(allVisibleIds);
              }
            }}
            className="min-h-[44px] shrink-0 rounded-xl border border-[#D4DCD7] bg-white px-4 text-xs font-medium text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]"
          >
            {allExpanded ? 'সব ধারা ভাঁজ করুন' : 'সব ধারা একসাথে খুলুন'}
          </button>
        </div>

        {/* Chapter Quick-Filter Tabs */}
        {(allBookChapters.length > 1 || (bookDefinitions.length > 0 && allBookChapters.length > 0)) && (
          <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
            <button
              type="button"
              onClick={() => onChangeChapter('all')}
              className={`min-h-[38px] shrink-0 rounded-lg border px-3 text-xs font-medium transition-colors ${
                selectedChapter === 'all'
                  ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white dark:border-[#1E7E5F] dark:bg-[#1E7E5F]'
                  : 'border-[#D4DCD7] bg-white text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF]'
              }`}
            >
              সব ({toBnNum(bookSections.length + bookDefinitions.length)})
            </button>

            {bookDefinitions.length > 0 && (
              <button
                type="button"
                onClick={() => onChangeChapter('__defs__')}
                className={`min-h-[38px] shrink-0 rounded-lg border px-3 text-xs font-medium transition-colors ${
                  selectedChapter === '__defs__'
                    ? 'border-[#9A7428] bg-[#9A7428] text-white dark:border-[#C99D4A] dark:bg-[#8A651D]'
                    : 'border-[#D4DCD7] bg-white text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF]'
                }`}
              >
                সংজ্ঞা ({toBnNum(bookDefinitions.length)})
              </button>
            )}

            {allBookChapters.map((chName) => {
              const countInCh = bookSections.filter((s) => s.chapter === chName).length;
              const isActive = selectedChapter === chName;
              return (
                <button
                  key={chName}
                  type="button"
                  onClick={() => onChangeChapter(chName)}
                  className={`min-h-[38px] shrink-0 rounded-lg border px-3 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white dark:border-[#1E7E5F] dark:bg-[#1E7E5F]'
                      : 'border-[#D4DCD7] bg-white text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF]'
                  }`}
                >
                  {chName} ({toBnNum(countInCh)})
                </button>
              );
            })}
          </div>
        )}

        {/* Definitions Chapter inside the Book */}
        {showDefinitions && (
          <section className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-serif-bn text-base font-bold text-[#18221E] dark:text-[#EDF2EF]">
                অধ্যায়: গুরুত্বপূর্ণ সংজ্ঞা ও আইনি পরিভাষা
              </h2>
              <span className="font-mono-num text-xs text-[#596861] dark:text-[#98A8A0]">
                {toBnNum(filteredDefs.length)}টি
              </span>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E3E7E3] bg-white divide-y divide-[#E9EEEA] dark:border-[#23332D] dark:bg-[#141F1B] dark:divide-[#22312B]">
              {filteredDefs.map((def: LawDefinition) => {
                const isOpen = isItemExpanded(def.id);
                const isBookmarked = bookmarkedSet.has(def.id);

                return (
                  <div key={def.id}>
                    <button
                      type="button"
                      onClick={() => toggleExpand(def.id)}
                      className="flex min-h-[54px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F8F9F6] dark:hover:bg-[#1A2823]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="shrink-0 font-mono-num text-xs font-semibold text-[#9A7428] dark:text-[#D4AB58]">
                          {def.sectionRef}
                        </span>
                        <span className="truncate font-serif-bn text-sm font-semibold text-[#18221E] sm:text-[15px] dark:text-[#EDF2EF]">
                          — {def.term}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {isBookmarked && (
                          <Bookmark
                            className="h-3.5 w-3.5 text-[#9A7428] dark:text-[#D4AB58]"
                            fill="currentColor"
                          />
                        )}
                        <span className="hidden font-mono-num text-[11px] text-[#6B7A72] sm:inline dark:text-[#8E9F96]">
                          পৃ. {toBnNum(def.pdfPage)}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 text-[#596861]" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-[#596861]" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="space-y-3 border-t border-[#EBF0EC] bg-[#FAFBFA] px-4 py-4 dark:border-[#23332D] dark:bg-[#101815]">
                        <div className="rounded-xl border border-[#E6EAE6] bg-white p-3.5 dark:border-[#24342E] dark:bg-[#141F1B]">
                          <div className="mb-1 text-[11px] font-semibold text-[#596861] dark:text-[#98A8A0]">
                            মূল সংজ্ঞা (PDF পৃষ্ঠা {toBnNum(def.pdfPage)})
                          </div>
                          <p className="font-serif-bn text-sm leading-relaxed text-[#1F2C27] dark:text-[#E2EAE6]">
                            {def.definition}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[#D7E6DF] bg-[#F2F8F5] p-3.5 dark:border-[#213B31] dark:bg-[#11211B]">
                          <div className="mb-1 text-[11px] font-semibold text-[#0B4F3A] dark:text-[#34A882]">
                            সহজ বাংলা ব্যাখ্যা
                          </div>
                          <p className="text-sm leading-relaxed text-[#1C332B] dark:text-[#D5EAE1]">
                            {def.simpleMeaning}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenPdf(activeBook, def.pdfPage)}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D4DCD7] bg-white px-3 text-xs font-medium text-[#18221E] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF]"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            <span>PDF পৃষ্ঠা {toBnNum(def.pdfPage)} দেখুন</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleBookmark(def.id)}
                            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium ${
                              isBookmarked
                                ? 'border-[#9A7428] bg-[#FAF4E4] text-[#9A7428] dark:border-[#C99D4A] dark:bg-[#2A2416] dark:text-[#D4AB58]'
                                : 'border-[#D4DCD7] bg-white text-[#18221E] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF]'
                            }`}
                          >
                            <Bookmark
                              className="h-3.5 w-3.5"
                              fill={isBookmarked ? 'currentColor' : 'none'}
                            />
                            <span>{isBookmarked ? 'বুকমার্ক করা আছে' : 'বুকমার্ক'}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Chapter-by-Chapter Section Accordions */}
        {visibleChapters.length === 0 && !showDefinitions ? (
          <div className="rounded-2xl border border-[#E3E7E3] bg-white p-8 text-center text-sm text-[#596861] dark:border-[#23332D] dark:bg-[#141F1B] dark:text-[#98A8A0]">
            এই বইয়ে “{insideQuery}” সম্পর্কিত কোনো ধারা বা সংজ্ঞা পাওয়া যায়নি।
          </div>
        ) : (
          visibleChapters.map((group) => (
            <section key={group.chapter} className="space-y-2">
              <div className="flex items-center justify-between px-1">
                <h2 className="font-serif-bn text-base font-bold text-[#18221E] dark:text-[#EDF2EF]">
                  {group.chapter}
                </h2>
                <span className="font-mono-num text-xs text-[#596861] dark:text-[#98A8A0]">
                  {toBnNum(group.items.length)}টি
                </span>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E3E7E3] bg-white divide-y divide-[#E9EEEA] dark:border-[#23332D] dark:bg-[#141F1B] dark:divide-[#22312B]">
                {group.items.map((sec) => {
                  const isOpen = isItemExpanded(sec.id);
                  const isRead = readSet.has(sec.id);
                  const isBookmarked = bookmarkedSet.has(sec.id);

                  return (
                    <div key={sec.id} className="cv-auto-row">
                      {/* Collapsed Row: e.g. ধারা ৩ — তামাদির মেয়াদ শেষ হওয়ার পর মামলা দায়েরের ফল */}
                      <button
                        type="button"
                        onClick={() => toggleExpand(sec.id)}
                        className="flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F8F9F6] dark:hover:bg-[#1A2823]"
                      >
                        <div className="flex min-w-0 flex-1 items-start gap-2 sm:items-center">
                          <span className="shrink-0 font-mono-num text-xs font-bold text-[#0B4F3A] sm:text-sm dark:text-[#34A882]">
                            {sec.number}
                          </span>
                          <span className="min-w-0 font-serif-bn text-sm font-semibold leading-snug text-[#18221E] sm:text-[15px] dark:text-[#EDF2EF]">
                            — {sec.title}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          {isRead && (
                            <span
                              title="পড়া হয়েছে"
                              className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#E5F3EC] text-[#0B4F3A] dark:bg-[#143025] dark:text-[#6EE0B8]"
                            >
                              <Check className="h-3 w-3" />
                            </span>
                          )}
                          {isBookmarked && (
                            <Bookmark
                              className="h-3.5 w-3.5 text-[#9A7428] dark:text-[#D4AB58]"
                              fill="currentColor"
                            />
                          )}
                          <span className="hidden font-mono-num text-[11px] text-[#6B7A72] sm:inline dark:text-[#8E9F96]">
                            {sec.pdfPage > 0 ? `পৃ. ${toBnNum(sec.pdfPage)}` : 'তফসিল ১'}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="h-4 w-4 text-[#596861]" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-[#596861]" />
                          )}
                        </div>
                      </button>

                      {/* Expanded Content: Original Legal Text + Simple Explanation + Actions */}
                      {isOpen && (
                        <div className="space-y-3 border-t border-[#EBF0EC] bg-[#FAFBFA] px-4 py-4 dark:border-[#23332D] dark:bg-[#101815]">
                          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                            <div className="rounded-xl border border-[#E6EAE6] bg-white p-3.5 dark:border-[#24342E] dark:bg-[#141F1B]">
                              <div className="mb-1.5 text-[11px] font-semibold tracking-wide text-[#596861] dark:text-[#98A8A0]">
                                {sec.pdfPage > 0
                                  ? `মূল আইনি ভাষা ও বিবরণ (PDF পৃষ্ঠা ${toBnNum(sec.pdfPage)})`
                                  : 'মূল আইনি ভাষা ও বিবরণ (প্রথম তফসিল · সংযুক্ত)'}
                              </div>
                              <p className="font-serif-bn text-sm leading-relaxed text-[#1F2C27] dark:text-[#E2EAE6]">
                                {sec.originalProvision}
                              </p>
                            </div>

                            <div className="rounded-xl border border-[#D7E6DF] bg-[#F2F8F5] p-3.5 dark:border-[#213B31] dark:bg-[#11211B]">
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

                          {(sec.penaltyOrLimit || (sec.keyPoints && sec.keyPoints.length > 0)) && (
                            <div className="space-y-1 text-xs text-[#425049] dark:text-[#B4C2BB]">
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

                          {sec.needsReview && sec.reviewNote && (
                            <div className="flex items-start gap-2 rounded-lg border border-[#E7DEC4] bg-[#FCF9F0] px-3 py-2 text-xs text-[#6E5620] dark:border-[#3F3620] dark:bg-[#1F1B10] dark:text-[#DFC78D]">
                              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              <span>{sec.reviewNote}</span>
                            </div>
                          )}

                          <div className="flex flex-wrap gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => onToggleRead(sec.id)}
                              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
                                isRead
                                  ? 'border-[#0B4F3A] bg-[#0B4F3A] text-white dark:border-[#1E7E5F] dark:bg-[#1E7E5F]'
                                  : 'border-[#D4DCD7] bg-white text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF]'
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>{isRead ? 'পড়া হয়েছে' : 'পড়া চিহ্নিত করুন'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleBookmark(sec.id)}
                              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors ${
                                isBookmarked
                                  ? 'border-[#9A7428] bg-[#FAF4E4] text-[#9A7428] dark:border-[#C99D4A] dark:bg-[#2A2416] dark:text-[#D4AB58]'
                                  : 'border-[#D4DCD7] bg-white text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF]'
                              }`}
                            >
                              <Bookmark
                                className="h-3.5 w-3.5"
                                fill={isBookmarked ? 'currentColor' : 'none'}
                              />
                              <span>{isBookmarked ? 'বুকমার্ক করা আছে' : 'বুকমার্ক'}</span>
                            </button>

                            {sec.pdfPage > 0 && (
                              <button
                                type="button"
                                onClick={() => onOpenPdf(activeBook, sec.pdfPage)}
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#D4DCD7] bg-white px-3 text-xs font-medium text-[#18221E] hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:bg-[#141F1B] dark:text-[#EDF2EF]"
                              >
                                <FileText className="h-3.5 w-3.5" />
                                <span>PDF পৃষ্ঠা {toBnNum(sec.pdfPage)} দেখুন</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </div>
    );
  }

  // ==================== BOOKSHELF VIEW (8 SEPARATE BOOK ICONS) ====================
  const totalPages = ALL_LAWS.reduce((sum, l) => sum + l.pageCount, 0);
  const readCount = readSectionIds.length;
  const totalSections = ALL_SECTIONS.length;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Compact Overview Banner */}
      <section className="overflow-hidden rounded-2xl border border-[#E3E7E3] bg-white px-3.5 py-3 sm:p-6 dark:border-[#23332D] dark:bg-[#141F1B]">
        <div className="flex flex-col gap-2.5 sm:gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-1 sm:space-y-2">
            <p className="text-[10px] font-medium tracking-wide text-[#9A7428] sm:text-xs dark:text-[#C99D4A]">
              সকল মূল PDF সংযুক্ত · অফলাইন রেডি · কোনো লগইন নেই
            </p>
            <h1 className="font-serif-bn text-[18px] font-bold leading-tight tracking-tight text-[#18221E] sm:text-3xl dark:text-[#EDF2EF]">
              বাংলাদেশ বার কাউন্সিল বইয়ের তাক
            </h1>
            <p className="text-[11px] leading-snug text-[#4C5B54] sm:text-sm sm:leading-relaxed dark:text-[#A6B5AE]">
              যেকোনো বইয়ে ট্যাপ করে মূল PDF ও অধ্যায়ভিত্তিক ধারা ও ব্যাখ্যা পড়ুন।
            </p>
          </div>

          <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 lg:min-w-[360px]">
            <div className="min-w-0 rounded-lg border border-[#E3E7E3] bg-[#F8F9F6] px-1 py-1.5 text-center sm:rounded-xl sm:p-3 sm:text-left dark:border-[#23332D] dark:bg-[#0D1412]">
              <div className="font-mono-num text-[13px] font-bold leading-tight text-[#0B4F3A] sm:text-xl dark:text-[#34A882]">
                {toBnNum(ALL_LAWS.length)}
              </div>
              <div className="mt-0.5 text-[10px] leading-tight text-[#596861] sm:text-xs dark:text-[#98A8A0]">
                মূল বই
              </div>
            </div>
            <div className="min-w-0 rounded-lg border border-[#E3E7E3] bg-[#F8F9F6] px-1 py-1.5 text-center sm:rounded-xl sm:p-3 sm:text-left dark:border-[#23332D] dark:bg-[#0D1412]">
              <div className="font-mono-num text-[13px] font-bold leading-tight text-[#0B4F3A] sm:text-xl dark:text-[#34A882]">
                {toBnNum(ALL_MCQS.length)}
              </div>
              <div className="mt-0.5 text-[10px] leading-tight text-[#596861] sm:text-xs dark:text-[#98A8A0]">
                <span className="sm:hidden">MCQ</span>
                <span className="hidden sm:inline">MCQ প্রশ্ন</span>
              </div>
            </div>
            <div className="min-w-0 rounded-lg border border-[#E3E7E3] bg-[#F8F9F6] px-1 py-1.5 text-center sm:rounded-xl sm:p-3 sm:text-left dark:border-[#23332D] dark:bg-[#0D1412]">
              <div className="font-mono-num text-[13px] font-bold leading-tight text-[#0B4F3A] sm:text-xl dark:text-[#34A882]">
                {toBnNum(ALL_WRITTEN.length + ALL_VIVA.length)}
              </div>
              <div className="mt-0.5 whitespace-nowrap text-[10px] leading-tight text-[#596861] sm:text-xs dark:text-[#98A8A0]">
                <span className="sm:hidden">লিখিত/ভাইভা</span>
                <span className="hidden sm:inline">লিখিত ও ভাইভা</span>
              </div>
            </div>
            <div className="min-w-0 rounded-lg border border-[#E3E7E3] bg-[#F8F9F6] px-1 py-1.5 text-center sm:rounded-xl sm:p-3 sm:text-left dark:border-[#23332D] dark:bg-[#0D1412]">
              <div className="font-mono-num text-[12px] font-bold leading-tight whitespace-nowrap text-[#9A7428] sm:text-xl dark:text-[#C99D4A]">
                {toBnNum(readCount)}/{toBnNum(totalSections)}
              </div>
              <div className="mt-0.5 text-[10px] leading-tight text-[#596861] sm:text-xs dark:text-[#98A8A0]">
                <span className="sm:hidden">পঠিত</span>
                <span className="hidden sm:inline">পড়া হয়েছে</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bookshelf Icon Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#18221E] dark:text-[#EDF2EF]">
            ১. সকল আইন ও বই ({toBnNum(ALL_LAWS.length)}টি)
          </h2>
          <span className="text-xs text-[#596861] dark:text-[#98A8A0]">
            সংজ্ঞা: {toBnNum(ALL_DEFINITIONS.length)} · মোট PDF: {toBnNum(totalPages)} পৃষ্ঠা
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 sm:gap-3">
          {ALL_LAWS.map((law, index) => {
            const theme = BOOK_THEMES[law.id];
            const counts = getLawSectionCounts(law.id);
            const lawSections = SECTIONS_BY_LAW[law.id];
            const readInLaw = lawSections.filter((s) => readSet.has(s.id)).length;
            const percent =
              lawSections.length > 0 ? Math.round((readInLaw / lawSections.length) * 100) : 0;

            return (
              <button
                key={law.id}
                type="button"
                onClick={() => handleOpenBook(law.id)}
                className="group relative flex h-full min-h-[118px] flex-col items-center rounded-xl border border-[#E3E7E3] bg-white px-1 py-2 text-center transition-all duration-150 hover:border-[#0B4F3A] active:scale-[0.985] sm:min-h-[146px] sm:items-start sm:rounded-2xl sm:p-3.5 sm:text-left dark:border-[#23332D] dark:bg-[#141F1B] dark:hover:border-[#34A882]"
              >
                {/* Top row: Compact sculpted book emblem + volume numeral */}
                <div className="flex w-full items-start justify-center sm:justify-between sm:gap-2">
                  <div className="transition-transform duration-150 group-hover:-translate-y-0.5">
                    <LawBookIcon lawId={law.id} size="sm" />
                  </div>
                  <div className="absolute right-1 top-1 flex items-center gap-0.5 text-[#7A8881] sm:static dark:text-[#819289]">
                    <span className="font-mono-num text-[9px] font-medium sm:text-[11px]">
                      {toBnNum(index + 1).padStart(2, '০')}
                    </span>
                    <ChevronRight className="hidden h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 sm:block" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="mt-1.5 line-clamp-2 font-serif-bn text-[10px] font-bold leading-tight text-[#18221E] sm:mt-2.5 sm:text-sm sm:leading-snug dark:text-[#EDF2EF]">
                  {law.nameBn}
                </h3>

                {/* Quiet unboxed metadata (shown from sm upward for clean 4-col mobile cards) */}
                <p className="mt-1 hidden line-clamp-1 text-[11px] text-[#596861] sm:block dark:text-[#98A8A0]">
                  {toBnNum(counts.sections)} ধারা · {toBnNum(counts.mcqs)} MCQ
                </p>

                {/* Progress strip */}
                <div className="mt-auto w-full space-y-1 pt-1.5 sm:pt-2.5">
                  <div className="h-1 w-full overflow-hidden rounded-full bg-[#E9EEEA] dark:bg-[#22312B]">
                    <div
                      className={`h-full rounded-full transition-all ${theme.accentBar} ${theme.darkAccentBar}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-center text-[9px] sm:justify-between sm:text-[10px]">
                    <span className="hidden font-mono-num text-[#6B7A72] sm:inline dark:text-[#8E9F96]">
                      {toBnNum(readInLaw)}/{toBnNum(lawSections.length)} পঠিত
                    </span>
                    <span className={`font-mono-num font-semibold ${theme.textColor} ${theme.darkTextColor}`}>
                      {toBnNum(percent)}%
                      <span className="hidden sm:inline"> পড়া হয়েছে</span>
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Page Footer */}
      <footer className="border-t border-[#E3E7E3] pt-5 pb-2 text-center dark:border-[#23332D]">
        <p className="flex justify-center">
          <span className="sr-only">মোঃ জহিরুল ইসলাম রনি</span>
          <img
            src="/assets/author-name-light.png"
            alt=""
            aria-hidden="true"
            width={896}
            height={183}
            decoding="async"
            className="h-[46px] w-auto max-w-full select-none object-contain sm:h-[52px] dark:hidden"
          />
          <img
            src="/assets/author-name-dark.png"
            alt=""
            aria-hidden="true"
            width={896}
            height={183}
            decoding="async"
            className="hidden h-[46px] w-auto max-w-full select-none object-contain sm:h-[52px] dark:block"
          />
        </p>
        <p className="mt-1 text-xs text-[#4C5B54] dark:text-[#A6B5AE]">
          এম.কম হিসাববিজ্ঞান, এলএলবি।
        </p>
        <p className="mt-0.5 text-xs font-medium text-[#0B4F3A] dark:text-[#6EE0B8]">
          <a href="mailto:asijahir@gmail.com" className="hover:underline">
            E-mail: asijahir@gmail.com
          </a>
        </p>
      </footer>
    </div>
  );
}
