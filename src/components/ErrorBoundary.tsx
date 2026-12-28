import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'অপ্রত্যাশিত ত্রুটি ঘটেছে।',
    };
  }

  componentDidCatch(error: Error) {
    console.error('App ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      let friendly = 'অ্যাপটি লোড করতে সমস্যা হয়েছে। অনুগ্রহ করে পেজটি রিলোড করুন।';
      if (this.state.message.includes('Missing or insufficient permissions')) {
        friendly = 'ডাটাবেজ অনুমতির কারণে এই কাজটি সম্পন্ন হয়নি। পুনরায় লগইন করে চেষ্টা করুন।';
      } else if (this.state.message.includes('Quota exceeded')) {
        friendly = 'আজকের ফ্রি ডাটাবেজ ব্যবহারের সীমা পূর্ণ হয়েছে। আগামীকাল পুনরায় চালু হবে।';
      }
      return (
        <div className="min-h-dvh flex items-center justify-center p-6 bg-[#F8F9F6] dark:bg-[#0D1412]">
          <div className="w-full max-w-md rounded-2xl border border-[#E3E7E3] dark:border-[#23332D] bg-white dark:bg-[#141F1B] p-6 text-center">
            <AlertTriangle className="w-10 h-10 text-amber-600 mx-auto mb-3" />
            <h1 className="text-lg font-serif font-bold text-[#15201B] dark:text-[#ECF2EE]">
              একটি ত্রুটি ঘটেছে
            </h1>
            <p className="mt-2 text-sm text-[#4A5B53] dark:text-[#A6B6AE] leading-relaxed">
              {friendly}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0B4F3A] text-white text-sm font-medium hover:bg-[#083D2C] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              পুনরায় লোড করুন
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
