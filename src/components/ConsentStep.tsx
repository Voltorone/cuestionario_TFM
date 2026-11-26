'use client';

import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  RotateCcw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionary';
import type { IdentificationData } from '@/types/survey';

interface ConsentStepProps {
  dict: Dictionary;
  isRtl: boolean;
  identification: IdentificationData;
  answeredCount: number;
  totalQuestions: number;
  consentAccepted: boolean;
  isSubmitting: boolean;
  error: string | null;
  isDuplicate: boolean;
  onToggleConsent: (accepted: boolean) => void;
  onBack: () => void;
  onBackToIdentification: () => void;
  onResetAll: () => void;
  onSubmit: () => void;
}

export function ConsentStep({
  dict,
  isRtl,
  identification,
  answeredCount,
  totalQuestions,
  consentAccepted,
  isSubmitting,
  error,
  isDuplicate,
  onToggleConsent,
  onBack,
  onBackToIdentification,
  onResetAll,
  onSubmit,
}: ConsentStepProps) {
  const t = dict.consent;
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  const roleText =
    identification.role === 'student'
      ? dict.identification.roles.student
      : dict.identification.roles.family;

  const courseText = identification.course
    ? dict.identification.courses[identification.course]
    : '—';

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8 animate-fade-slide">
      <div className="flex items-start gap-3.5 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
          <ShieldCheck className="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t.title}</h1>
          <p className="text-slate-600 mt-1 text-base">{t.subtitle}</p>
        </div>
      </div>

      {/* Resumen breve */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {t.summaryRole}
          </div>
          <div className="text-base font-bold text-slate-900 mt-0.5">{roleText}</div>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {t.summaryCourse}
          </div>
          <div className="text-base font-bold text-slate-900 mt-0.5">{courseText}</div>
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {t.summaryAnswered}
          </div>
          <div className="text-base font-bold text-teal-700 mt-0.5">
            {answeredCount} / {totalQuestions}
          </div>
        </div>
      </div>

      {/* Bloque RGPD / LOPDGDD */}
      <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-5 mb-6 space-y-3 text-sm sm:text-base text-slate-800 leading-relaxed">
        <h2 className="font-bold text-sky-950 text-base">{t.gdprHeading}</h2>
        <p>{t.gdprBody1}</p>
        <p>{t.gdprBody2}</p>
        <p>{t.gdprBody3}</p>
      </div>

      {/* Casilla obligatoria de consentimiento */}
      <button
        type="button"
        role="checkbox"
        aria-checked={consentAccepted}
        onClick={() => onToggleConsent(!consentAccepted)}
        className={`w-full flex items-start gap-4 p-4 rounded-2xl border-2 text-start transition-all cursor-pointer ${
          consentAccepted
            ? 'border-teal-600 bg-teal-50/70 text-slate-900'
            : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
        }`}
      >
        <span
          className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
            consentAccepted ? 'border-teal-600 bg-teal-600 text-white' : 'border-slate-300 bg-white'
          }`}
        >
          {consentAccepted && <Check className="w-5 h-5 stroke-[3]" aria-hidden="true" />}
        </span>
        <span className="text-base font-semibold leading-snug">
          {t.checkboxLabel} <span className="text-rose-600">*</span>
        </span>
      </button>

      {/* Aviso de duplicado */}
      {isDuplicate && (
        <div
          role="alert"
          className="mt-6 p-5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 space-y-4 animate-fade-slide"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="font-bold text-lg">{dict.errors.duplicateTitle}</h3>
              <p className="text-sm sm:text-base mt-1 leading-relaxed">
                {dict.errors.duplicateMessage}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onBackToIdentification}
              className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2 rounded-xl bg-white border border-amber-300 text-amber-950 font-semibold text-sm hover:bg-amber-100/50 cursor-pointer"
            >
              <span>{dict.errors.duplicateBackButton}</span>
            </button>
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2 rounded-xl bg-amber-700 text-white font-semibold text-sm hover:bg-amber-800 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{dict.errors.duplicateResetButton}</span>
            </button>
          </div>
        </div>
      )}

      {/* Error genérico o de consentimiento */}
      {error && !isDuplicate && (
        <div
          role="alert"
          className="mt-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-3 animate-fade-slide"
        >
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm sm:text-base font-medium">{error}</p>
        </div>
      )}

      {/* Botones finales */}
      <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 min-h-[54px] px-5 py-3 rounded-xl border-2 border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
        >
          <BackIcon className="w-5 h-5" aria-hidden="true" />
          <span>{dict.navigation.back}</span>
        </button>

        <button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-base shadow-sm disabled:opacity-60 active:scale-[0.98] transition-all cursor-pointer"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
              <span>{dict.navigation.submitting}</span>
            </>
          ) : (
            <>
              <Send className="w-5 h-5" aria-hidden="true" />
              <span>{dict.navigation.submit}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
