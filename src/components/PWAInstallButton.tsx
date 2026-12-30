import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface Props {
  compact?: boolean;
  guideOpen?: boolean;
  onGuideOpenChange?: (open: boolean) => void;
}

export const PWAInstallButton: React.FC<Props> = ({
  compact = false,
  guideOpen,
  onGuideOpenChange,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [localGuideOpen, setLocalGuideOpen] = useState(false);

  const showGuide = guideOpen ?? localGuideOpen;
  const setShowGuide = (open: boolean) => {
    if (onGuideOpenChange) {
      onGuideOpenChange(open);
    } else {
      setLocalGuideOpen(open);
    }
  };

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={
          compact
            ? 'inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl bg-[#0B4F3A] text-white text-xs font-medium hover:bg-[#083D2C] transition-colors whitespace-nowrap shrink-0'
            : 'inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B4F3A] text-white text-sm font-medium hover:bg-[#083D2C] transition-colors whitespace-nowrap shrink-0'
        }
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>অ্যাপ ইনস্টল করুন</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className={
          compact
            ? 'inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl border border-[#C8D0CA] dark:border-[#2E423B] bg-white dark:bg-[#141F1B] text-[#15201B] dark:text-[#ECF2EE] text-xs font-medium hover:bg-[#EFF3F0] dark:hover:bg-[#1B2B25] transition-colors whitespace-nowrap shrink-0'
            : 'inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border border-[#C8D0CA] dark:border-[#2E423B] bg-white dark:bg-[#141F1B] text-[#15201B] dark:text-[#ECF2EE] text-sm font-medium hover:bg-[#EFF3F0] dark:hover:bg-[#1B2B25] transition-colors whitespace-nowrap shrink-0'
        }
      >
        <Smartphone className="w-4 h-4 shrink-0" />
        <span>{compact ? 'ইনস্টল' : 'ফোনে অ্যাপ হিসেবে যোগ করুন'}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#141F1B] border border-[#E3E7E3] dark:border-[#23332D] p-6 pb-safe"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="install-guide-title"
                  className="text-lg font-serif font-bold text-[#15201B] dark:text-[#ECF2EE]"
                >
                  {isIOS ? 'iPhone / iPad-এ ইনস্টল করুন' : 'Android ফোনে ইনস্টল করুন'}
                </h2>
                <p className="mt-1 text-xs text-[#5A6B63] dark:text-[#98A8A0]">
                  হোম স্ক্রিন থেকে দ্রুত এবং অফলাইনে ব্যবহারের জন্য
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#5A6B63] hover:bg-[#EFF3F0] dark:hover:bg-[#1B2B25]"
                aria-label="বন্ধ করুন"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-3 text-sm text-[#2A3A33] dark:text-[#DCE5DF] leading-relaxed">
                <li>১. Safari ব্রাউজারের নিচে <strong>Share</strong> আইকনে ট্যাপ করুন।</li>
                <li>২. নিচে স্ক্রল করে <strong>Add to Home Screen</strong> নির্বাচন করুন।</li>
                <li>৩. উপরে ডানদিকে <strong>Add</strong> ট্যাপ করুন।</li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-3 text-sm text-[#2A3A33] dark:text-[#DCE5DF] leading-relaxed">
                <li>১. Android Chrome ব্রাউজারের উপরে ডানদিকে <strong>⋮ (তিন ডট)</strong> মেনুতে ট্যাপ করুন।</li>
                <li>২. <strong>Add to Home screen</strong> অথবা <strong>Install app</strong> নির্বাচন করুন।</li>
                <li>৩. নিশ্চিত করলে আপনার ফোনের অ্যাপ লিস্টে <strong>আইন শিক্ষা</strong> যুক্ত হয়ে যাবে এবং অফলাইনেও পড়া যাবে।</li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full min-h-[44px] rounded-xl bg-[#0B4F3A] text-white text-sm font-medium hover:bg-[#083D2C] transition-colors"
            >
              বুঝেছি
            </button>
          </div>
        </div>
      )}
    </>
  );
};
