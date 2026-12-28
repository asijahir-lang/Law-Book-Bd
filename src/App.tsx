import {
  Award,
  BarChart3,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  FileText,
  HelpCircle,
  LayoutGrid,
  Menu,
  MessageSquare,
  Moon,
  PenTool,
  Scale,
  Search,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PWAInstallButton } from './components/PWAInstallButton';
import { BookmarksBackupView } from './components/study/BookmarksBackupView';
import { DefinitionsView } from './components/study/DefinitionsView';
import { LawsBookView } from './components/study/LawsBookView';
import { McqPracticeView } from './components/study/McqPracticeView';
import { ModelTestView } from './components/study/ModelTestView';
import { PdfPreviewModal } from './components/study/PdfPreviewModal';
import { ResultsProgressView } from './components/study/ResultsProgressView';
import { SectionsView } from './components/study/SectionsView';
import { VivaView } from './components/study/VivaView';
import { WrittenView } from './components/study/WrittenView';
import {
  SECTION_MENU,
  getTodayKey,
  toBnNum,
  type AppSection,
  type LawId,
  type LawMeta,
  type ModelTestResult,
  type PersistedStudyState,
} from './data';
import { getOrCreateDailyLog, loadStudyState, saveStudyState } from './lib/localStudyStore';

const SECTION_ICON: Record<AppSection, typeof BookOpen> = {
  laws: Scale,
  sections: BookOpen,
  explanations: Sparkles,
  definitions: FileText,
  important: Award,
  mcq: HelpCircle,
  written: PenTool,
  viva: MessageSquare,
  model_test: ClipboardCheck,
  results: Award,
  progress: BarChart3,
  bookmarks: Bookmark,
};

const MOBILE_TABS: Array<{ id: AppSection | 'menu'; label: string; icon: typeof BookOpen }> = [
  { id: 'laws', label: 'আইনসমূহ', icon: Scale },
  { id: 'sections', label: 'ধারাসমূহ', icon: BookOpen },
  { id: 'mcq', label: 'MCQ', icon: HelpCircle },
  { id: 'model_test', label: 'টেস্ট', icon: ClipboardCheck },
  { id: 'menu', label: 'আরও', icon: LayoutGrid },
];

export default function App() {
  const [state, setState] = useState<PersistedStudyState>(() => loadStudyState());
  const [activeSection, setActiveSection] = useState<AppSection>('laws');
  const [selectedLawId, setSelectedLawId] = useState<LawId | 'all'>('all');
  const [globalSearch, setGlobalSearch] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pdfPreview, setPdfPreview] = useState<{ law: LawMeta; page: number } | null>(null);
  const [openBookId, setOpenBookId] = useState<LawId | null>(null);

  // Sync state to localStorage
  useEffect(() => {
    saveStudyState(state);
  }, [state]);

  // Apply dark mode class on documentElement
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  const navigateTo = useCallback((section: AppSection, lawId?: LawId | 'all') => {
    setActiveSection(section);
    if (section === 'laws' && lawId === undefined) {
      setOpenBookId(null);
    }
    if (lawId !== undefined) setSelectedLawId(lawId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const toggleRead = useCallback((sectionId: string) => {
    setState((prev) => {
      const exists = prev.readSectionIds.includes(sectionId);
      const readSectionIds = exists
        ? prev.readSectionIds.filter((id) => id !== sectionId)
        : [...prev.readSectionIds, sectionId];

      const todayKey = getTodayKey();
      const today = getOrCreateDailyLog(prev.dailyLogs, todayKey);
      const dailyLogs = {
        ...prev.dailyLogs,
        [todayKey]: {
          ...today,
          sectionsRead: Math.max(0, today.sectionsRead + (exists ? -1 : 1)),
        },
      };
      return { ...prev, readSectionIds, dailyLogs };
    });
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedIds.includes(id);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((x) => x !== id)
          : [id, ...prev.bookmarkedIds],
      };
    });
  }, []);

  const answerMcq = useCallback((mcqId: string, selectedIndex: number, isCorrect: boolean) => {
    setState((prev) => {
      const alreadyAnswered = Boolean(prev.mcqAttemptMap[mcqId]);
      const todayKey = getTodayKey();
      const today = getOrCreateDailyLog(prev.dailyLogs, todayKey);
      return {
        ...prev,
        mcqAttemptMap: {
          ...prev.mcqAttemptMap,
          [mcqId]: { selected: selectedIndex, correct: isCorrect },
        },
        dailyLogs: {
          ...prev.dailyLogs,
          [todayKey]: {
            ...today,
            mcqsAttempted: today.mcqsAttempted + (alreadyAnswered ? 0 : 1),
            mcqsCorrect: today.mcqsCorrect + (!alreadyAnswered && isCorrect ? 1 : 0),
          },
        },
      };
    });
  }, []);

  const resetMcqAttempts = useCallback(() => {
    setState((prev) => ({ ...prev, mcqAttemptMap: {} }));
  }, []);

  const completeModelTest = useCallback((result: ModelTestResult) => {
    setState((prev) => {
      const todayKey = getTodayKey();
      const today = getOrCreateDailyLog(prev.dailyLogs, todayKey);
      const extraMins = Math.max(1, Math.round(result.elapsedSeconds / 60));
      return {
        ...prev,
        testResults: [result, ...prev.testResults],
        dailyLogs: {
          ...prev.dailyLogs,
          [todayKey]: {
            ...today,
            minutes: today.minutes + extraMins,
            testsCompleted: today.testsCompleted + 1,
          },
        },
      };
    });
  }, []);

  const addStudyMinutes = useCallback((mins: number) => {
    setState((prev) => {
      const todayKey = getTodayKey();
      const today = getOrCreateDailyLog(prev.dailyLogs, todayKey);
      return {
        ...prev,
        dailyLogs: {
          ...prev.dailyLogs,
          [todayKey]: { ...today, minutes: today.minutes + mins },
        },
      };
    });
  }, []);

  const updateDailyGoal = useCallback((mins: number) => {
    setState((prev) => ({ ...prev, dailyGoalMinutes: mins }));
  }, []);

  const deleteTestResult = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      testResults: prev.testResults.filter((r) => r.id !== id),
    }));
  }, []);

  const openPdf = useCallback((law: LawMeta, page = 1) => {
    setPdfPreview({ law, page });
  }, []);

  const activeMeta = SECTION_MENU.find((m) => m.id === activeSection) || SECTION_MENU[0];

  return (
    <ErrorBoundary>
      <div className="min-h-[100dvh] bg-[#F8F9F6] text-[#18221E] transition-colors dark:bg-[#0D1412] dark:text-[#EDF2EF]">
        {/* Desktop Left Sidebar */}
        <aside className="fixed inset-y-0 left-0 z-30 hidden w-[264px] flex-col border-r border-[#E3E7E3] bg-white lg:flex dark:border-[#23332D] dark:bg-[#141F1B]">
          <div className="flex h-16 items-center gap-2.5 border-b border-[#E3E7E3] px-5 dark:border-[#23332D]">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B4F3A] text-white dark:bg-[#1E7E5F]">
              <Scale className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="truncate font-serif-bn text-base font-bold leading-tight text-[#18221E] dark:text-[#EDF2EF]">
                Law Study BD
              </div>
              <div className="text-[11px] text-[#596861] dark:text-[#98A8A0]">
                আইন শিক্ষা · বার কাউন্সিল
              </div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-3" aria-label="প্রধান মেনু">
            <ul className="space-y-0.5">
              {SECTION_MENU.map((item) => {
                const Icon = SECTION_ICON[item.id];
                const active = activeSection === item.id;
                const badgeCount =
                  item.id === 'bookmarks' ? state.bookmarkedIds.length : 0;

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className={`flex min-h-[42px] w-full items-center gap-2.5 rounded-xl px-3 text-left text-[13px] font-medium transition-colors ${
                        active
                          ? 'bg-[#E9F3EE] text-[#0B4F3A] dark:bg-[#173027] dark:text-[#6EE0B8]'
                          : 'text-[#425049] hover:bg-[#F3F6F3] dark:text-[#A6B5AE] dark:hover:bg-[#1C2A25]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">
                        {item.num}. {item.label}
                      </span>
                      {badgeCount > 0 && (
                        <span className="ml-auto font-mono-num text-[11px] text-[#9A7428] dark:text-[#D4AB58]">
                          {toBnNum(badgeCount)}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="border-t border-[#E3E7E3] p-4 dark:border-[#23332D]">
            <PWAInstallButton />
            <p className="mt-2.5 text-[11px] text-[#596861] dark:text-[#98A8A0]">
              ৮টি মূল আইন · ৫৭ পৃষ্ঠা PDF সংরক্ষিত
            </p>
          </div>
        </aside>

        {/* Main Shell */}
        <div className="flex min-h-[100dvh] flex-col lg:pl-[264px]">
          {/* Compact Top Header (52px mobile, 64px desktop) */}
          <header className="sticky top-0 z-20 flex h-[54px] items-center justify-between gap-2 border-b border-[#E3E7E3] bg-white/95 px-3 backdrop-blur-sm sm:px-6 lg:h-16 dark:border-[#23332D] dark:bg-[#141F1B]/95">
            <div className="flex min-w-0 items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="মেনু খুলুন"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#18221E] hover:bg-[#F3F6F3] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <div className="truncate font-serif-bn text-sm font-bold text-[#18221E] dark:text-[#EDF2EF]">
                  Law Study BD
                </div>
                <div className="truncate text-[11px] text-[#596861] dark:text-[#98A8A0]">
                  {activeMeta.num}. {activeMeta.label}
                </div>
              </div>
            </div>

            {/* Desktop Global Search */}
            <div className="relative hidden max-w-md flex-1 lg:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7A72]" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="যেকোনো ধারা, সংজ্ঞা বা প্রশ্ন খুঁজুন..."
                className="min-h-[40px] w-full rounded-xl border border-[#D4DCD7] bg-[#F8F9F6] pl-9 pr-8 text-sm text-[#18221E] outline-none focus:border-[#0B4F3A] dark:border-[#2E4039] dark:bg-[#0D1412] dark:text-[#EDF2EF] dark:focus:border-[#34A882]"
              />
              {globalSearch && (
                <button
                  type="button"
                  onClick={() => setGlobalSearch('')}
                  aria-label="অনুসন্ধান মুছুন"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7A72]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <div className="lg:hidden">
                <PWAInstallButton compact />
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={state.theme === 'dark' ? 'লাইট মোড' : 'ডার্ক মোড'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4DCD7] text-[#18221E] transition-colors hover:bg-[#F3F6F3] dark:border-[#2E4039] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]"
              >
                {state.theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </header>

          {/* Content */}
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 pb-24 sm:px-6 lg:py-6 lg:pb-10">
            {activeSection === 'laws' && (
              <LawsBookView
                openBookId={openBookId}
                onOpenBook={setOpenBookId}
                readSectionIds={state.readSectionIds}
                bookmarkedIds={state.bookmarkedIds}
                onToggleRead={toggleRead}
                onToggleBookmark={toggleBookmark}
                onSelectLaw={(lawId, target) => navigateTo(target, lawId)}
                onOpenPdf={openPdf}
              />
            )}

            {(activeSection === 'sections' ||
              activeSection === 'explanations' ||
              activeSection === 'important') && (
              <SectionsView
                mode={activeSection}
                selectedLawId={selectedLawId}
                onChangeLaw={setSelectedLawId}
                globalSearch={globalSearch}
                readSectionIds={state.readSectionIds}
                bookmarkedIds={state.bookmarkedIds}
                onToggleRead={toggleRead}
                onToggleBookmark={toggleBookmark}
                onOpenPdf={openPdf}
              />
            )}

            {activeSection === 'definitions' && (
              <DefinitionsView
                selectedLawId={selectedLawId}
                onChangeLaw={setSelectedLawId}
                globalSearch={globalSearch}
                bookmarkedIds={state.bookmarkedIds}
                onToggleBookmark={toggleBookmark}
                onOpenPdf={openPdf}
              />
            )}

            {activeSection === 'mcq' && (
              <McqPracticeView
                selectedLawId={selectedLawId}
                onChangeLaw={setSelectedLawId}
                globalSearch={globalSearch}
                attemptMap={state.mcqAttemptMap}
                bookmarkedIds={state.bookmarkedIds}
                onAnswerMcq={answerMcq}
                onResetAttempts={resetMcqAttempts}
                onToggleBookmark={toggleBookmark}
                onOpenPdf={openPdf}
              />
            )}

            {activeSection === 'written' && (
              <WrittenView
                selectedLawId={selectedLawId}
                onChangeLaw={setSelectedLawId}
                globalSearch={globalSearch}
                bookmarkedIds={state.bookmarkedIds}
                onToggleBookmark={toggleBookmark}
                onOpenPdf={openPdf}
              />
            )}

            {activeSection === 'viva' && (
              <VivaView
                selectedLawId={selectedLawId}
                onChangeLaw={setSelectedLawId}
                globalSearch={globalSearch}
                bookmarkedIds={state.bookmarkedIds}
                onToggleBookmark={toggleBookmark}
                onOpenPdf={openPdf}
              />
            )}

            {activeSection === 'model_test' && (
              <ModelTestView onCompleteTest={completeModelTest} />
            )}

            {(activeSection === 'results' || activeSection === 'progress') && (
              <ResultsProgressView
                mode={activeSection}
                state={state}
                onAddStudyMinutes={addStudyMinutes}
                onUpdateGoal={updateDailyGoal}
                onDeleteResult={deleteTestResult}
              />
            )}

            {activeSection === 'bookmarks' && (
              <BookmarksBackupView
                state={state}
                onToggleBookmark={toggleBookmark}
                onRestoreState={setState}
                onOpenPdf={openPdf}
              />
            )}
          </main>
        </div>

        {/* Mobile Bottom Tab Bar (64px) */}
        <nav
          className="pb-safe fixed inset-x-0 bottom-0 z-20 flex h-[64px] items-center justify-around border-t border-[#E3E7E3] bg-white/95 backdrop-blur-sm lg:hidden dark:border-[#23332D] dark:bg-[#141F1B]/95"
          aria-label="মোবাইল নেভিগেশন"
        >
          {MOBILE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive =
              tab.id === 'menu'
                ? mobileMenuOpen || !['laws', 'sections', 'mcq', 'model_test'].includes(activeSection)
                : activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() =>
                  tab.id === 'menu' ? setMobileMenuOpen(true) : navigateTo(tab.id)
                }
                className={`flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#0B4F3A] dark:text-[#6EE0B8]'
                    : 'text-[#596861] dark:text-[#98A8A0]'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile All-12-Sections Drawer */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-40 flex items-end bg-black/50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="সকল ১২টি বিভাগ"
            onClick={() => setMobileMenuOpen(false)}
          >
            <div
              className="pb-safe max-h-[85dvh] w-full overflow-y-auto rounded-t-3xl border-t border-[#E3E7E3] bg-white p-5 dark:border-[#23332D] dark:bg-[#141F1B]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-serif-bn text-lg font-bold text-[#18221E] dark:text-[#EDF2EF]">
                  সকল ১২টি বিভাগ
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="বন্ধ করুন"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#596861] hover:bg-[#F3F6F3] dark:text-[#98A8A0] dark:hover:bg-[#1D2C26]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {SECTION_MENU.map((item) => {
                  const Icon = SECTION_ICON[item.id];
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className={`flex min-h-[48px] items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#0B4F3A] bg-[#E9F3EE] text-[#0B4F3A] dark:border-[#34A882] dark:bg-[#173027] dark:text-[#6EE0B8]'
                          : 'border-[#E3E7E3] text-[#18221E] dark:border-[#23332D] dark:text-[#DCE5E0]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">
                        {item.num}. {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Source PDF Modal */}
        {pdfPreview && (
          <PdfPreviewModal
            law={pdfPreview.law}
            page={pdfPreview.page}
            onClose={() => setPdfPreview(null)}
          />
        )}
      </div>
    </ErrorBoundary>
  );
}
