import { Bookmark, Download, FileText, Smartphone, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import {
  ALL_DEFINITIONS,
  ALL_MCQS,
  ALL_SECTIONS,
  ALL_VIVA,
  ALL_WRITTEN,
  LAW_BY_ID,
  toBnNum,
  type LawMeta,
  type PersistedStudyState,
} from '../../data';
import { exportBackupJson, parseBackupJson } from '../../lib/localStudyStore';

interface BookmarksBackupViewProps {
  state: PersistedStudyState;
  onToggleBookmark: (id: string) => void;
  onRestoreState: (next: PersistedStudyState) => void;
  onOpenPdf: (law: LawMeta, page?: number) => void;
}

export function BookmarksBackupView({
  state,
  onToggleBookmark,
  onRestoreState,
  onOpenPdf,
}: BookmarksBackupViewProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const savedSections = ALL_SECTIONS.filter((s) => state.bookmarkedIds.includes(s.id));
  const savedDefs = ALL_DEFINITIONS.filter((d) => state.bookmarkedIds.includes(d.id));
  const savedMcqs = ALL_MCQS.filter((m) => state.bookmarkedIds.includes(m.id));
  const savedWritten = ALL_WRITTEN.filter((w) => state.bookmarkedIds.includes(w.id));
  const savedViva = ALL_VIVA.filter((v) => state.bookmarkedIds.includes(v.id));

  const totalSaved =
    savedSections.length + savedDefs.length + savedMcqs.length + savedWritten.length + savedViva.length;

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseBackupJson(text);
    if (parsed) {
      onRestoreState(parsed);
      setNotice('ব্যাকআপ ফাইল সফলভাবে পুনরুদ্ধার করা হয়েছে।');
    } else {
      setNotice('দুঃখিত, ব্যাকআপ ফাইলটি সঠিক ফরম্যাটে নেই।');
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-serif-bn text-xl font-bold text-[#18221E] sm:text-2xl dark:text-[#EDF2EF]">
          ১২. গুরুত্বপূর্ণ বিষয়, বুকমার্ক ও ব্যাকআপ ({toBnNum(totalSaved)})
        </h1>
        <p className="text-sm text-[#596861] dark:text-[#98A8A0]">
          সংরক্ষিত সকল ধারা, সংজ্ঞা ও প্রশ্ন একত্রে দেখুন এবং আপনার পড়ার অগ্রগতি ব্যাকআপ নিন।
        </p>
      </div>

      {/* Bookmarks */}
      {totalSaved === 0 ? (
        <div className="rounded-2xl border border-[#E3E7E3] bg-white p-8 text-center text-sm text-[#596861] dark:border-[#23332D] dark:bg-[#141F1B] dark:text-[#98A8A0]">
          এখনো কোনো বিষয় বুকমার্ক করা হয়নি। যেকোনো ধারা, সংজ্ঞা, MCQ, লিখিত বা ভাইভা কার্ডে বুকমার্ক আইকন চাপুন।
        </div>
      ) : (
        <div className="space-y-3">
          {savedSections.map((s) => {
            const law = LAW_BY_ID[s.lawId];
            return (
              <div
                key={s.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]"
              >
                <div className="min-w-0">
                  <p className="text-xs text-[#596861] dark:text-[#98A8A0]">
                    ধারা · {law.shortName} · {s.number} · {s.pdfPage > 0 ? `PDF পৃ. ${toBnNum(s.pdfPage)}` : 'তফসিল ১ · সংযুক্ত'}
                  </p>
                  <h3 className="mt-0.5 font-serif-bn text-base font-bold text-[#18221E] dark:text-[#EDF2EF]">
                    {s.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#425049] dark:text-[#B4C2BB]">{s.simpleExplanation}</p>
                </div>
                <div className="flex shrink-0 gap-1">
                  {s.pdfPage > 0 && (
                    <button
                      type="button"
                      onClick={() => onOpenPdf(law, s.pdfPage)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4DCD7] text-[#596861] dark:border-[#2E4039]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(s.id)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#9A7428] bg-[#FAF4E4] text-[#9A7428] dark:bg-[#2A2416] dark:text-[#D4AB58]"
                  >
                    <Bookmark className="h-3.5 w-3.5" fill="currentColor" />
                  </button>
                </div>
              </div>
            );
          })}

          {savedDefs.map((d) => {
            const law = LAW_BY_ID[d.lawId];
            return (
              <div
                key={d.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]"
              >
                <div className="min-w-0">
                  <p className="text-xs text-[#596861] dark:text-[#98A8A0]">
                    সংজ্ঞা · {law.shortName} · {d.sectionRef} ·{' '}
                    {d.pdfPage > 0 ? `পৃ. ${toBnNum(d.pdfPage)}` : 'সংযুক্ত'}
                  </p>
                  <h3 className="mt-0.5 font-serif-bn text-base font-bold text-[#18221E] dark:text-[#EDF2EF]">
                    {d.term}
                  </h3>
                  <p className="mt-1 text-xs text-[#425049] dark:text-[#B4C2BB]">{d.simpleMeaning}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleBookmark(d.id)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#9A7428] bg-[#FAF4E4] text-[#9A7428] dark:bg-[#2A2416] dark:text-[#D4AB58]"
                >
                  <Bookmark className="h-3.5 w-3.5" fill="currentColor" />
                </button>
              </div>
            );
          })}

          {savedMcqs.map((m) => (
            <div
              key={m.id}
              className="flex items-start justify-between gap-3 rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]"
            >
              <div className="min-w-0">
                <p className="text-xs text-[#596861] dark:text-[#98A8A0]">
                  MCQ · {LAW_BY_ID[m.lawId].shortName} · {m.sectionRef} ·{' '}
                  {m.pdfPage > 0 ? `পৃ. ${toBnNum(m.pdfPage)}` : 'সংযুক্ত'}
                </p>
                <h3 className="mt-0.5 font-serif-bn text-sm font-bold text-[#18221E] dark:text-[#EDF2EF]">
                  {m.question}
                </h3>
                <p className="mt-1 text-xs text-[#0B4F3A] dark:text-[#34A882]">
                  সঠিক উত্তর: {m.options[m.correctIndex]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleBookmark(m.id)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#9A7428] bg-[#FAF4E4] text-[#9A7428] dark:bg-[#2A2416] dark:text-[#D4AB58]"
              >
                <Bookmark className="h-3.5 w-3.5" fill="currentColor" />
              </button>
            </div>
          ))}

          {[...savedWritten, ...savedViva].map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-3 rounded-2xl border border-[#E3E7E3] bg-white p-4 dark:border-[#23332D] dark:bg-[#141F1B]"
            >
              <div className="min-w-0">
                <p className="text-xs text-[#596861] dark:text-[#98A8A0]">
                  {'marks' in item ? 'লিখিত' : 'ভাইভা'} · {LAW_BY_ID[item.lawId].shortName} · {item.sectionRef} ·{' '}
                  {item.pdfPage > 0 ? `পৃ. ${toBnNum(item.pdfPage)}` : 'সংযুক্ত'}
                </p>
                <h3 className="mt-0.5 font-serif-bn text-sm font-bold text-[#18221E] dark:text-[#EDF2EF]">
                  {item.question}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onToggleBookmark(item.id)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#9A7428] bg-[#FAF4E4] text-[#9A7428] dark:bg-[#2A2416] dark:text-[#D4AB58]"
              >
                <Bookmark className="h-3.5 w-3.5" fill="currentColor" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Backup & Restore */}
      <section className="rounded-2xl border border-[#E3E7E3] bg-white p-5 dark:border-[#23332D] dark:bg-[#141F1B]">
        <h2 className="text-base font-semibold text-[#18221E] dark:text-[#EDF2EF]">
          অগ্রগতি ব্যাকআপ ও পুনরুদ্ধার (অফলাইন JSON)
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-[#596861] dark:text-[#98A8A0]">
          কোনো অ্যাকাউন্ট বা লগইন ছাড়াই আপনার বুকমার্ক, পড়া ধারা, MCQ উত্তর ও মডেল টেস্টের ফলাফল এই ডিভাইসে সংরক্ষিত থাকে। ফোন পরিবর্তন করলে ব্যাকআপ ডাউনলোড করে অন্য ফোনে পুনরুদ্ধার করুন।
        </p>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => {
              exportBackupJson(state);
              setNotice('ব্যাকআপ JSON ফাইল ডাউনলোড হয়েছে।');
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0B4F3A] px-4 text-xs font-medium text-white dark:bg-[#1E7E5F]"
          >
            <Download className="h-4 w-4" />
            <span>ব্যাকআপ ডাউনলোড করুন</span>
          </button>

          <input ref={fileRef} type="file" accept="application/json" onChange={handleImport} className="hidden" />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#D4DCD7] px-4 text-xs font-medium text-[#18221E] dark:border-[#2E4039] dark:text-[#EDF2EF]"
          >
            <Upload className="h-4 w-4" />
            <span>ব্যাকআপ পুনরুদ্ধার</span>
          </button>
        </div>

        {notice && (
          <p className="mt-3 text-xs font-medium text-[#0B4F3A] dark:text-[#34A882]">{notice}</p>
        )}
      </section>

      {/* Android App (PWA / APK) Instructions */}
      <section className="rounded-2xl border border-[#E3E7E3] bg-white p-5 dark:border-[#23332D] dark:bg-[#141F1B]">
        <div className="flex items-center gap-2 text-base font-semibold text-[#18221E] dark:text-[#EDF2EF]">
          <Smartphone className="h-5 w-5 text-[#0B4F3A] dark:text-[#34A882]" />
          <span>Android অ্যাপ (PWA ও APK) তৈরি করার সহজ নিয়ম</span>
        </div>
        <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[#425049] dark:text-[#B4C2BB]">
          <li>
            <strong>১. সরাসরি ইনস্টল (সবচেয়ে সহজ):</strong> Android Chrome ব্রাউজারে প্রকাশিত অ্যাপের লিংক খুলুন → উপরের “অ্যাপ ইনস্টল” বাটনে বা Chrome মেনুর “Add to Home screen / Install app” অপশনে চাপুন।
          </li>
          <li>
            <strong>২. APK তৈরি (PWABuilder):</strong> প্রকাশিত HTTPS লিংকটি <span className="font-mono-num">pwabuilder.com</span> এ বসিয়ে “Package for Stores → Android” নির্বাচন করুন। বিনামূল্যে সাইনড APK ও AAB ফাইল ডাউনলোড করা যাবে।
          </li>
          <li>
            <strong>৩. অফলাইন ব্যবহার:</strong> একবার ইন্টারনেটসহ অ্যাপটি খুললে মূল ৮টি আইনের সব ধারা, সংজ্ঞা, MCQ, লিখিত ও ভাইভা প্রশ্ন ফোনে ক্যাশ হয়ে থাকবে এবং অফলাইনেও চলবে।
          </li>
        </ol>
      </section>
    </div>
  );
}
