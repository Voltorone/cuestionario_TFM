'use client';

import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Clock,
  Compass,
  HandHeart,
  Heart,
  Home,
  Laptop,
  Lightbulb,
  MessageCircle,
  School,
  ShieldCheck,
  Smile,
  Sparkles,
  Users,
} from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionary';
import type { AnswerValue, QuestionIconName, SurveyQuestion } from '@/types/survey';

const ICON_MAP: Record<QuestionIconName, React.ComponentType<{ className?: string }>> = {
  school: School,
  users: Users,
  heart: Heart,
  book: BookOpen,
  message: MessageCircle,
  sparkles: Sparkles,
  laptop: Laptop,
  shield: ShieldCheck,
  clock: Clock,
  compass: Compass,
  award: Award,
  smile: Smile,
  lightbulb: Lightbulb,
  home: Home,
  hand: HandHeart,
};

const LIKERT_EMOJIS = ['😟', '🙁', '😐', '🙂', '😄'];

interface QuestionStepProps {
  question: SurveyQuestion;
  currentIndex: number;
  totalQuestions: number;
  locale: Locale;
  dict: Dictionary;
  isRtl: boolean;
  value: AnswerValue | undefined;
  error: string | null;
  onChange: (value: AnswerValue) => void;
  onBack: () => void;
  onNext: () => void;
}

export function QuestionStep({
  question,
  currentIndex,
  totalQuestions,
  locale,
  dict,
  isRtl,
  value,
  error,
  onChange,
  onBack,
  onNext,
}: QuestionStepProps) {
  const Icon = ICON_MAP[question.icon] ?? School;
  const qTrans = question.translations[locale] ?? question.translations.es;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const progressText = dict.survey.progressLabel
    .replace('{current}', String(currentIndex + 1))
    .replace('{total}', String(totalQuestions));

  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;

  const toggleMultipleOption = (code: string) => {
    const currentList = Array.isArray(value) ? value : [];
    if (currentList.includes(code)) {
      onChange(currentList.filter((item) => item !== code));
    } else {
      onChange([...currentList, code]);
    }
  };

  return (
    <div key={question.id} className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8 animate-fade-slide">
      {/* Barra de progreso */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm font-semibold text-slate-600 mb-2">
          <span>{progressText}</span>
          <span className="text-teal-700 font-bold">{progressPercent}%</span>
        </div>
        <div
          className="w-full h-3 bg-slate-100 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-teal-600 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Cabecera de la pregunta con icono universal */}
      <div className="flex items-start gap-4 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
          <Icon className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="flex-1">
          <div className="mb-2">
            <span
              className={`inline-block text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                question.required
                  ? 'bg-amber-50 text-amber-800 border border-amber-200'
                  : 'bg-slate-100 text-slate-600 border border-slate-200'
              }`}
            >
              {question.required ? dict.app.requiredBadge : dict.app.optionalBadge}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            {qTrans.text}
          </h2>
          {qTrans.helper && (
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">{qTrans.helper}</p>
          )}
        </div>
      </div>

      {/* Área de respuesta según tipo */}
      <div className="my-6">
        {/* 1. ESCALA LIKERT (1 a 5) */}
        {question.type === 'likert' && (
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5" role="radiogroup" aria-label={qTrans.text}>
            {[1, 2, 3, 4, 5].map((num) => {
              const selected = value === num;
              const labelKey = String(num) as '1' | '2' | '3' | '4' | '5';
              return (
                <button
                  key={num}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onChange(num)}
                  className={`flex sm:flex-col items-center justify-between sm:justify-center gap-2 p-3.5 sm:p-4 rounded-2xl border-2 text-center transition-all min-h-[58px] sm:min-h-[116px] cursor-pointer active:scale-[0.98] ${
                    selected
                      ? 'border-teal-600 bg-teal-50 text-teal-950 shadow-xs'
                      : 'border-slate-200 bg-slate-50/40 hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <div className="flex sm:flex-col items-center gap-2.5 sm:gap-1.5">
                    <span className="text-2xl" aria-hidden="true">
                      {LIKERT_EMOJIS[num - 1]}
                    </span>
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-bold ${
                        selected ? 'bg-teal-600 text-white' : 'bg-white border border-slate-300 text-slate-700'
                      }`}
                    >
                      {num}
                    </span>
                  </div>
                  <span className="text-sm font-semibold leading-tight">
                    {dict.survey.likertLabels[labelKey]}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* 2. OPCIÓN MÚLTIPLE (SELECCIÓN ÚNICA) */}
        {question.type === 'single_choice' && question.options && (
          <div className="space-y-3" role="radiogroup" aria-label={qTrans.text}>
            {question.options.map((opt) => {
              const selected = value === opt.code;
              const label = qTrans.options?.[opt.code] ?? opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onChange(opt.code)}
                  className={`w-full flex items-center justify-between gap-4 p-4 rounded-2xl border-2 text-start transition-all min-h-[58px] cursor-pointer active:scale-[0.99] ${
                    selected
                      ? 'border-teal-600 bg-teal-50 text-teal-950 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <span className="text-base font-medium leading-snug">{label}</span>
                  <span
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                      selected ? 'border-teal-600 bg-teal-600 text-white' : 'border-slate-300 bg-white'
                    }`}
                  >
                    {selected && <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* 3. CASILLAS DE VERIFICACIÓN (SELECCIÓN MÚLTIPLE) */}
        {question.type === 'multiple_choice' && question.options && (
          <div>
            <p className="text-sm font-medium text-teal-800 mb-3">{dict.survey.multipleHint}</p>
            <div className="space-y-3" role="group" aria-label={qTrans.text}>
              {question.options.map((opt) => {
                const selectedList = Array.isArray(value) ? value : [];
                const selected = selectedList.includes(opt.code);
                const label = qTrans.options?.[opt.code] ?? opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    role="checkbox"
                    aria-checked={selected}
                    onClick={() => toggleMultipleOption(opt.code)}
                    className={`w-full flex items-center justify-between gap-4 p-4 rounded-2xl border-2 text-start transition-all min-h-[58px] cursor-pointer active:scale-[0.99] ${
                      selected
                        ? 'border-teal-600 bg-teal-50 text-teal-950 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <span className="text-base font-medium leading-snug">{label}</span>
                    <span
                      className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
                        selected ? 'border-teal-600 bg-teal-600 text-white' : 'border-slate-300 bg-white'
                      }`}
                    >
                      {selected && <Check className="w-4 h-4 stroke-[3]" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. DESLIZANTE (SLIDER) */}
        {question.type === 'slider' && (
          <div className="bg-slate-50 rounded-2xl p-5 sm:p-6 border border-slate-200">
            <div className="flex justify-center mb-5">
              <div className="inline-flex items-center justify-center min-w-[76px] h-14 px-5 rounded-2xl bg-teal-700 text-white text-2xl font-extrabold shadow-xs">
                {typeof value === 'number' ? value : '—'}
              </div>
            </div>
            <input
              type="range"
              min={question.min ?? 0}
              max={question.max ?? 10}
              step={question.step ?? 1}
              value={typeof value === 'number' ? value : Math.round(((question.min ?? 0) + (question.max ?? 10)) / 2)}
              onChange={(e) => onChange(Number(e.target.value))}
              className="w-full survey-slider"
              aria-label={qTrans.text}
            />
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-600 mt-3 gap-2">
              <span>{qTrans.minLabel ?? question.min ?? 0}</span>
              <span>{qTrans.maxLabel ?? question.max ?? 10}</span>
            </div>
          </div>
        )}

        {/* 5. RESPUESTA ABIERTA CORTA */}
        {question.type === 'short_text' && (
          <input
            type="text"
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={qTrans.placeholder ?? ''}
            maxLength={180}
            className="w-full min-h-[56px] px-4 py-3.5 rounded-2xl border-2 border-slate-200 focus:border-teal-600 bg-slate-50/50 focus:bg-white text-base text-slate-900 placeholder:text-slate-400 transition-colors"
            aria-label={qTrans.text}
          />
        )}

        {/* 6. RESPUESTA ABIERTA LARGA */}
        {question.type === 'long_text' && (
          <div>
            <textarea
              rows={4}
              value={typeof value === 'string' ? value : ''}
              onChange={(e) => onChange(e.target.value)}
              placeholder={qTrans.placeholder ?? ''}
              maxLength={1000}
              className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-teal-600 bg-slate-50/50 focus:bg-white text-base text-slate-900 placeholder:text-slate-400 transition-colors resize-y"
              aria-label={qTrans.text}
            />
            <div className="text-end text-xs text-slate-500 mt-1.5">
              {(typeof value === 'string' ? value.length : 0)} / 1000 {dict.survey.charactersLabel}
            </div>
          </div>
        )}
      </div>

      {/* Mensaje de error amable */}
      {error && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-3 animate-fade-slide"
        >
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm sm:text-base font-medium">{error}</p>
        </div>
      )}

      {/* Botones de navegación */}
      <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 min-h-[54px] px-5 py-3 rounded-xl border-2 border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 active:scale-[0.98] transition-all cursor-pointer"
        >
          <BackIcon className="w-5 h-5" aria-hidden="true" />
          <span>{dict.navigation.back}</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-base shadow-sm active:scale-[0.98] transition-all cursor-pointer"
        >
          <span>{dict.navigation.next}</span>
          <NextIcon className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
