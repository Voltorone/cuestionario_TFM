'use client';

import { CheckCircle2, RotateCcw } from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionary';

interface ThankYouStepProps {
  dict: Dictionary;
  onReset: () => void;
}

export function ThankYouStep({ dict, onReset }: ThankYouStepProps) {
  const t = dict.thankYou;

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 sm:p-10 text-center animate-fade-slide">
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center text-emerald-600">
          <CheckCircle2 className="w-11 h-11" aria-hidden="true" />
        </div>
      </div>

      <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
        {t.title}
      </h1>
      <p className="text-base sm:text-lg text-slate-600 max-w-lg mx-auto leading-relaxed mb-8">
        {t.subtitle}
      </p>

      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center justify-center gap-3 min-h-[58px] px-8 py-4 rounded-2xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-base sm:text-lg shadow-sm active:scale-[0.98] transition-all cursor-pointer"
      >
        <RotateCcw className="w-5 h-5" aria-hidden="true" />
        <span>{t.newResponseButton}</span>
      </button>

      <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mt-5 leading-relaxed">
        {t.deviceNote}
      </p>
    </div>
  );
}
