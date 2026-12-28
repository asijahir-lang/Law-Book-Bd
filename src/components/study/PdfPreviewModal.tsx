import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { toBnNum, type LawMeta } from '../../data';

interface PdfPreviewModalProps {
  law: LawMeta;
  page?: number;
  onClose: () => void;
}

export function PdfPreviewModal({ law, page = 1, onClose }: PdfPreviewModalProps) {
  const safePage = Math.max(1, Math.min(page, law.pageCount));
  const pdfUrl = `${law.pdfPath}#page=${safePage}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${law.nameBn} মূল PDF`}
      onClick={onClose}
    >
      <div
        className="flex h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-[#E3E7E3] bg-white sm:h-[88vh] sm:rounded-2xl dark:border-[#23332D] dark:bg-[#141F1B]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex min-h-[56px] items-center justify-between gap-3 border-b border-[#E3E7E3] px-4 py-3 dark:border-[#23332D]">
          <div className="flex min-w-0 items-center gap-2.5">
            <FileText className="h-5 w-5 shrink-0 text-[#0B4F3A] dark:text-[#34A882]" />
            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold text-[#18221E] sm:text-base dark:text-[#EDF2EF]">
                {law.nameBn}
              </h2>
              <p className="text-xs text-[#596861] dark:text-[#98A8A0]">
                মূল সোর্স PDF · পৃষ্ঠা {toBnNum(safePage)} / {toBnNum(law.pageCount)}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={law.pdfPath}
              download
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D4DCD7] px-3 text-xs font-medium text-[#18221E] transition-colors hover:bg-[#F1F5F2] dark:border-[#2E4039] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]"
            >
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">ডাউনলোড</span>
            </a>
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#D4DCD7] px-3 text-xs font-medium text-[#18221E] transition-colors hover:bg-[#F1F5F2] dark:border-[#2E4039] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="hidden sm:inline">নতুন ট্যাবে</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="বন্ধ করুন"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4DCD7] text-[#18221E] transition-colors hover:bg-[#F1F5F2] dark:border-[#2E4039] dark:text-[#EDF2EF] dark:hover:bg-[#1D2C26]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#F3F5F2] dark:bg-[#0D1412]">
          <iframe
            src={pdfUrl}
            title={`${law.nameBn} PDF পৃষ্ঠা ${safePage}`}
            className="h-full w-full border-0"
          />
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-[#E3E7E3] px-4 py-2.5 text-xs text-[#596861] dark:border-[#23332D] dark:text-[#98A8A0]">
          <span>অনেক Android ব্রাউজারে PDF দেখতে ডাউনলোড বা “নতুন ট্যাবে” চাপুন।</span>
          <span className="shrink-0 font-mono-num">{toBnNum(law.pageCount)} পৃষ্ঠা</span>
        </div>
      </div>
    </div>
  );
}
