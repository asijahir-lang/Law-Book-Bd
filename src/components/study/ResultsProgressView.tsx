import { CheckCircle2, Clock, Pause, Play, Trash2, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ALL_LAWS, ALL_MCQS, ALL_SECTIONS, toBnNum, type ModelTestResult, type PersistedStudyState } from '../../data';
import { formatDurationBn, getLast7Days, getOrCreateDailyLog } from '../../lib/localStudyStore';

interface ResultsProgressViewProps {
  mode: 'results' | 'progress';
  state: PersistedStudyState;
  onAddStudyMinutes: (mins: number) => void;
  onUpdateGoal: (mins: number) => void;
  onDeleteResult: (id: string) => void;
}

export function ResultsProgressView({
  mode,
  state,
  onAddStudyMinutes,
  onUpdateGoal,
  onDeleteResult,
}: ResultsProgressViewProps) {
  const [expandedTestId, setExpandedTestId] = useState<string | null>(null);
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    if (!timerRunning) return;
    const t = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [timerRunning]);

  const stopAndSaveTimer = () => {
    setTimerRunning(false);
    const mins = Math.max(1, Math.round(elapsedSec / 60));
    if (elapsedSec >= 10) {
      onAddStudyMinutes(mins);
    }
    setElapsedSec(0);
  };

  if (mode === 'results') {
    const avgScore =
      state.testResults.length > 0
        ? Math.round(state.testResults.reduce((s, r) => s + r.scorePercent, 0) / state.testResults.length)
        : 0;
    const bestScore =
      state.testResults.length > 0 ? Math.max(...state.testResults.map((r) => r.scorePercent)) : 0;

    return (
      <div className="space-y-5">
        <div className="space-y-1">
          <h1 className="font-serif-bn text-xl font-bold text-[#18221E] sm:text-2xl dark:text-[#EDF2EF]">
            ১০. পরীক্ষার ফলাফল ({toBnNum(state.testResults.length)}টি পরীক্ষা)
          </h1>
          <p className="text-sm text-[#596861] dark:text-[#98A8A0]">
            আপনার দেওয়া সকল মডেল টেস্টের স্কোর ও বিস্তারিত উত্তর ইতিহাস এই ডিভাইসে সংরক্ষিত রয়েছে।
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-[#E3E7E3] bg-white p-3.5 dark:border-[#23332D] dark:bg-[#141F1B]">
            <div className="font-mono-num text-xl font-bold text-[#18221E] dark:text-[#EDF2EF]">
              {toBnNum(state.testResults.length)}
            </div>
            <div className="text-xs text-[#596861] dark:text-[#98A8A0]">মোট পরীক্ষা</div>
          </div>
          <div className="rounded-xl border border-[#E3E7E3] bg-white p-3.5 dark:border-[#23332D] dark:bg-[#141F1B]">
            <div className="font-mono-num text-xl font-bold text-[#0B4F3A] dark:text-[#34A882]">
              {toBnNum(avgScore)}%
            </div>
            <div className="text-xs text-[#596861] dark:text-[#98A8A0]">গড় স্কোর</div>
          </div>
          <div className="rounded-xl border border-[#E3E7E3] bg-white p-3.5 dark:border-[#23332D] dark:bg-[#141F1B]">
            <div className="font-mono-num text-xl font-bold text-[#9A7428] dark:text-[#D4AB58]">
              {toBnNum(bestScore)}%
            </div>
            <div className="text-xs text-[#596861] dark:text-[#98A8A0]">সর্বোচ্চ</div>
          </div>
        </div>

        {state.testResults.length === 0 ? (
          <div className="rounded-2xl border border-[#E3E7E3] bg-white p-8 text-center text-sm text-[#596861] dark:border-[#23332D] dark:bg-[#141F1B] dark:text-[#98A8A0]">
            এখনো কোনো মডেল টেস্ট দেওয়া হয়নি। “৯. মডেল টেস্ট” বিভাগ থেকে প্রথম পরীক্ষা দিন।
          </div>
        ) : (
          <div className="space-y-3">
            {state.testResults.map((res: ModelTestResult) => {
              const isOpen = expandedTestId === res.id;
              return (
                <article
                  key={res.id}
                  className="rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="font-serif-bn text-base font-bold text-[#18221E] dark:text-[#EDF2EF]">
                        {res.title}
                      </h2>
                      <p className="mt-0.5 text-xs text-[#596861] dark:text-[#98A8A0]">
                        {new Date(res.completedAt).toLocaleDateString('bn-BD')} · সঠিক {toBnNum(res.correctCount)} · ভুল{' '}
                        {toBnNum(res.wrongCount)} · সময় {toBnNum(formatDurationBn(res.elapsedSeconds))}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-mono-num text-base font-bold text-[#0B4F3A] dark:text-[#34A882]">
                        {toBnNum(res.finalScore)}/{toBnNum(res.totalQuestions)} ({toBnNum(res.scorePercent)}%)
                      </span>
                      <button
                        type="button"
                        onClick={() => onDeleteResult(res.id)}
                        aria-label="ইতিহাস মুছুন"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E3E7E3] text-[#6B7A72] hover:text-[#B42318] dark:border-[#2E4039]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedTestId(isOpen ? null : res.id)}
                    className="mt-2 text-xs font-medium text-[#0B4F3A] hover:underline dark:text-[#34A882]"
                  >
                    {isOpen ? 'উত্তর পর্যালোচনা বন্ধ করুন' : 'উত্তর পর্যালোচনা দেখুন'}
                  </button>

                  {isOpen && (
                    <div className="mt-3 space-y-2 border-t border-[#E8ECE8] pt-3 dark:border-[#23332D]">
                      {res.questionIds.map((qId, idx) => {
                        const q = ALL_MCQS.find((m) => m.id === qId);
                        if (!q) return null;
                        const ans = res.answers[idx];
                        const ok = ans === q.correctIndex;
                        return (
                          <div key={qId} className="rounded-xl bg-[#F8F9F6] p-3 text-xs dark:bg-[#0E1613]">
                            <p className="font-semibold text-[#18221E] dark:text-[#EDF2EF]">
                              {toBnNum(idx + 1)}. {q.question}
                            </p>
                            <p
                              className={`mt-1 flex items-center gap-1 ${
                                ok ? 'text-[#0B4F3A] dark:text-[#34A882]' : 'text-[#B42318] dark:text-[#F97066]'
                              }`}
                            >
                              {ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                              <span>সঠিক: {q.options[q.correctIndex]}</span>
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // --- Section 11: Study Progress ---
  const today = getOrCreateDailyLog(state.dailyLogs);
  const last7 = getLast7Days(state.dailyLogs);
  const maxMin = Math.max(state.dailyGoalMinutes, ...last7.map((d) => d.minutes), 30);
  const totalMcqAttempted = Object.keys(state.mcqAttemptMap).length;
  const totalMcqCorrect = Object.values(state.mcqAttemptMap).filter((a) => a.correct).length;
  const totalReadPct =
    ALL_SECTIONS.length > 0 ? Math.round((state.readSectionIds.length / ALL_SECTIONS.length) * 100) : 0;

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="font-serif-bn text-xl font-bold text-[#18221E] sm:text-2xl dark:text-[#EDF2EF]">
          ১১. পড়ার অগ্রগতি ও দৈনিক ট্র্যাকার
        </h1>
        <p className="text-sm text-[#596861] dark:text-[#98A8A0]">
          আপনার দৈনিক পড়াশোনার সময়, আইনভিত্তিক দক্ষতা ও MCQ অনুশীলনের অগ্রগতি দেখুন।
        </p>
      </div>

      {/* Study Timer & Daily Goal */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#E3E7E3] bg-white p-5 dark:border-[#23332D] dark:bg-[#141F1B]">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#18221E] dark:text-[#EDF2EF]">
            <Clock className="h-4 w-4 text-[#0B4F3A] dark:text-[#34A882]" />
            <span>আজকের পড়ার টাইমার</span>
          </div>
          <div className="mt-3 font-mono-num text-4xl font-bold text-[#0B4F3A] dark:text-[#34A882]">
            {toBnNum(formatDurationBn(elapsedSec))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTimerRunning((v) => !v)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#0B4F3A] px-4 text-xs font-medium text-white dark:bg-[#1E7E5F]"
            >
              {timerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{timerRunning ? 'বিরতি' : 'শুরু করুন'}</span>
            </button>
            <button
              type="button"
              disabled={elapsedSec < 10}
              onClick={stopAndSaveTimer}
              className="min-h-[42px] rounded-xl border border-[#D4DCD7] px-4 text-xs font-medium text-[#18221E] disabled:opacity-40 dark:border-[#2E4039] dark:text-[#EDF2EF]"
            >
              সংরক্ষণ করুন
            </button>
            <button
              type="button"
              onClick={() => onAddStudyMinutes(15)}
              className="min-h-[42px] rounded-xl border border-[#D4DCD7] px-3 text-xs font-medium text-[#596861] dark:border-[#2E4039] dark:text-[#98A8A0]"
            >
              +১৫ মিনিট
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E3E7E3] bg-white p-5 dark:border-[#23332D] dark:bg-[#141F1B]">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-[#18221E] dark:text-[#EDF2EF]">আজকের লক্ষ্য</span>
            <select
              value={state.dailyGoalMinutes}
              onChange={(e) => onUpdateGoal(Number(e.target.value))}
              aria-label="দৈনিক লক্ষ্য"
              className="min-h-[36px] rounded-lg border border-[#D4DCD7] bg-[#F8F9F6] px-2 text-xs text-[#18221E] dark:border-[#2E4039] dark:bg-[#0D1412] dark:text-[#EDF2EF]"
            >
              {[30, 45, 60, 90, 120, 180].map((m) => (
                <option key={m} value={m}>
                  {toBnNum(m)} মিনিট / দিন
                </option>
              ))}
            </select>
          </div>
          <div className="mt-3 font-mono-num text-2xl font-bold text-[#18221E] dark:text-[#EDF2EF]">
            {toBnNum(today.minutes)} / {toBnNum(state.dailyGoalMinutes)} মিনিট
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E9EEEA] dark:bg-[#22312B]">
            <div
              className="h-full rounded-full bg-[#0B4F3A] dark:bg-[#34A882]"
              style={{ width: `${Math.min(100, Math.round((today.minutes / state.dailyGoalMinutes) * 100))}%` }}
            />
          </div>
          <p className="mt-3 text-xs text-[#596861] dark:text-[#98A8A0]">
            সামগ্রিক ধারা সম্পন্ন: {toBnNum(state.readSectionIds.length)}/{toBnNum(ALL_SECTIONS.length)} ({toBnNum(totalReadPct)}%) · MCQ সঠিক: {toBnNum(totalMcqCorrect)}/{toBnNum(totalMcqAttempted)}
          </p>
        </div>
      </div>

      {/* 7-Day Activity Bars */}
      <div className="rounded-2xl border border-[#E3E7E3] bg-white p-5 dark:border-[#23332D] dark:bg-[#141F1B]">
        <h2 className="text-sm font-semibold text-[#18221E] dark:text-[#EDF2EF]">গত ৭ দিনের পড়াশোনা (মিনিট)</h2>
        <div className="mt-4 grid grid-cols-7 gap-2">
          {last7.map((d) => {
            const h = Math.max(6, Math.round((d.minutes / maxMin) * 100));
            const dayNum = d.date.slice(8);
            return (
              <div key={d.date} className="flex flex-col items-center gap-1.5">
                <div className="font-mono-num text-[11px] text-[#596861] dark:text-[#98A8A0]">
                  {toBnNum(d.minutes)}
                </div>
                <div className="flex h-28 w-full items-end justify-center rounded-lg bg-[#F3F6F3] p-1 dark:bg-[#0E1613]">
                  <div
                    className="w-full rounded bg-[#0B4F3A] dark:bg-[#34A882]"
                    style={{ height: `${h}%` }}
                  />
                </div>
                <div className="font-mono-num text-[11px] text-[#596861] dark:text-[#98A8A0]">
                  {toBnNum(dayNum)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Law-wise mastery */}
      <div className="rounded-2xl border border-[#E3E7E3] bg-white p-5 dark:border-[#23332D] dark:bg-[#141F1B]">
        <h2 className="mb-3 text-sm font-semibold text-[#18221E] dark:text-[#EDF2EF]">আইনভিত্তিক অগ্রগতি</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ALL_LAWS.map((law) => {
            const lawSecs = ALL_SECTIONS.filter((s) => s.lawId === law.id);
            const done = lawSecs.filter((s) => state.readSectionIds.includes(s.id)).length;
            const pct = lawSecs.length > 0 ? Math.round((done / lawSecs.length) * 100) : 0;
            return (
              <div key={law.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#18221E] dark:text-[#EDF2EF]">{law.shortName}</span>
                  <span className="font-mono-num text-[#596861] dark:text-[#98A8A0]">
                    {toBnNum(done)}/{toBnNum(lawSecs.length)} ({toBnNum(pct)}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E9EEEA] dark:bg-[#22312B]">
                  <div className="h-full rounded-full bg-[#0B4F3A] dark:bg-[#34A882]" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
