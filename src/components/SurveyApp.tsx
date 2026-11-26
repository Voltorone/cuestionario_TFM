'use client';

import { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import { SURVEY_QUESTIONS } from '@/data/questions';
import { getDirection, isRtlLocale, SUPPORTED_LANGUAGES, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { computeParticipantHashClient } from '@/lib/hash';
import type { AnswerValue, CourseCode, IdentificationData } from '@/types/survey';
import { WelcomeScreen } from './WelcomeScreen';
import { IdentificationStep } from './IdentificationStep';
import { QuestionStep } from './QuestionStep';
import { ConsentStep } from './ConsentStep';
import { ThankYouStep } from './ThankYouStep';

type FlowStep = 'welcome' | 'identification' | 'questions' | 'consent' | 'thankyou';

const INITIAL_IDENTIFICATION: IdentificationData = {
  fullName: '',
  role: '',
  age: '',
  course: '',
  familyRelation: '',
};

export function SurveyApp() {
  const [step, setStep] = useState<FlowStep>('welcome');
  const [locale, setLocale] = useState<Locale>('es');
  const [startedAt, setStartedAt] = useState<number | null>(null);

  const [identification, setIdentification] = useState<IdentificationData>(INITIAL_IDENTIFICATION);
  const [idErrors, setIdErrors] = useState<Record<string, string>>({});

  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [questionError, setQuestionError] = useState<string | null>(null);

  const [consentAccepted, setConsentAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isDuplicate, setIsDuplicate] = useState(false);

  const dict = getDictionary(locale);
  const dir = step === 'welcome' ? 'ltr' : getDirection(locale);
  const isRtl = step !== 'welcome' && isRtlLocale(locale);

  useEffect(() => {
    if (step === 'welcome') {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = 'es';
    } else {
      document.documentElement.dir = getDirection(locale);
      document.documentElement.lang = locale;
    }
  }, [locale, step]);

  const handleSelectLanguage = (selected: Locale) => {
    setLocale(selected);
    setStartedAt((prev) => prev ?? Date.now());
    setStep('identification');
  };

  const handleResetAll = () => {
    setStep('welcome');
    setLocale('es');
    setStartedAt(null);
    setIdentification(INITIAL_IDENTIFICATION);
    setIdErrors({});
    setQuestionIndex(0);
    setAnswers({});
    setQuestionError(null);
    setConsentAccepted(false);
    setIsSubmitting(false);
    setSubmitError(null);
    setIsDuplicate(false);
  };

  const validateIdentification = (): boolean => {
    const errors: Record<string, string> = {};
    if (!identification.fullName.trim()) {
      errors.fullName = dict.errors.requiredField;
    }
    if (!identification.role) {
      errors.role = dict.errors.requiredField;
    }
    if (!identification.course) {
      errors.course = dict.errors.requiredField;
    }
    if (identification.role === 'student') {
      const ageNum = Number(identification.age);
      if (!identification.age || Number.isNaN(ageNum) || ageNum < 6 || ageNum > 25) {
        errors.age = dict.errors.invalidAge;
      }
    }
    if (identification.role === 'family' && !identification.familyRelation) {
      errors.familyRelation = dict.errors.requiredField;
    }

    setIdErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleIdentificationNext = () => {
    if (validateIdentification()) {
      setQuestionIndex(0);
      setQuestionError(null);
      setStep('questions');
    }
  };

  const isQuestionAnswered = (qId: string): boolean => {
    const val = answers[qId];
    if (val === undefined || val === null) return false;
    if (typeof val === 'string') return val.trim().length > 0;
    if (Array.isArray(val)) return val.length > 0;
    if (typeof val === 'number') return !Number.isNaN(val);
    return false;
  };

  const handleQuestionNext = () => {
    const currentQuestion = SURVEY_QUESTIONS[questionIndex];
    if (currentQuestion.required && !isQuestionAnswered(currentQuestion.id)) {
      setQuestionError(dict.errors.requiredQuestion);
      return;
    }

    setQuestionError(null);
    if (questionIndex < SURVEY_QUESTIONS.length - 1) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      setSubmitError(null);
      setIsDuplicate(false);
      setStep('consent');
    }
  };

  const handleQuestionBack = () => {
    setQuestionError(null);
    if (questionIndex > 0) {
      setQuestionIndex((prev) => prev - 1);
    } else {
      setStep('identification');
    }
  };

  const handleSubmitSurvey = async () => {
    if (!consentAccepted) {
      setSubmitError(dict.errors.consentRequired);
      return;
    }

    if (!identification.role || !identification.course) {
      setStep('identification');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setIsDuplicate(false);

    try {
      const participantHash = await computeParticipantHashClient({
        fullName: identification.fullName,
        role: identification.role,
        course: identification.course as CourseCode,
        familyRelation: identification.familyRelation,
      });

      const durationSeconds = startedAt
        ? Math.max(1, Math.round((Date.now() - startedAt) / 1000))
        : 0;

      const response = await fetch('/api/survey/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participantHash,
          durationSeconds,
          selectedLanguage: locale,
          role: identification.role,
          age: identification.role === 'student' ? Number(identification.age) : null,
          course: identification.course,
          familyRelation:
            identification.role === 'family' ? identification.familyRelation || 'other' : null,
          consentAccepted: true,
          consentTimestamp: new Date().toISOString(),
          answers,
        }),
      });

      if (response.status === 409) {
        setIsDuplicate(true);
        setIsSubmitting(false);
        return;
      }

      if (!response.ok) {
        setSubmitError(dict.errors.networkError);
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setStep('thankyou');
    } catch {
      setSubmitError(dict.errors.networkError);
      setIsSubmitting(false);
    }
  };

  if (step === 'welcome') {
    return <WelcomeScreen onSelectLanguage={handleSelectLanguage} />;
  }

  const currentLangMeta = SUPPORTED_LANGUAGES.find((l) => l.code === locale);
  const answeredCount = SURVEY_QUESTIONS.filter((q) => isQuestionAnswered(q.id)).length;

  return (
    <div dir={dir} lang={locale} className="min-h-screen flex flex-col bg-slate-50">
      {/* Barra superior limpia */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <span className="font-bold text-slate-900 text-sm sm:text-base truncate">
            {dict.app.title}
          </span>

          {step !== 'thankyou' && (
            <button
              type="button"
              onClick={() => setStep('welcome')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs sm:text-sm font-semibold text-slate-700 shrink-0 cursor-pointer"
              aria-label={dict.app.changeLanguage}
            >
              <Globe className="w-4 h-4 text-teal-700" aria-hidden="true" />
              <span>{currentLangMeta?.nativeName}</span>
            </button>
          )}
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-6 sm:py-10">
        {step === 'identification' && (
          <IdentificationStep
            dict={dict}
            isRtl={isRtl}
            data={identification}
            errors={idErrors}
            onChange={(updated) => {
              setIdentification(updated);
              setIdErrors({});
            }}
            onBackToWelcome={() => setStep('welcome')}
            onNext={handleIdentificationNext}
          />
        )}

        {step === 'questions' && (
          <QuestionStep
            question={SURVEY_QUESTIONS[questionIndex]}
            currentIndex={questionIndex}
            totalQuestions={SURVEY_QUESTIONS.length}
            locale={locale}
            dict={dict}
            isRtl={isRtl}
            value={answers[SURVEY_QUESTIONS[questionIndex].id]}
            error={questionError}
            onChange={(val) => {
              const qId = SURVEY_QUESTIONS[questionIndex].id;
              setAnswers((prev) => ({ ...prev, [qId]: val }));
              setQuestionError(null);
            }}
            onBack={handleQuestionBack}
            onNext={handleQuestionNext}
          />
        )}

        {step === 'consent' && (
          <ConsentStep
            dict={dict}
            isRtl={isRtl}
            identification={identification}
            answeredCount={answeredCount}
            totalQuestions={SURVEY_QUESTIONS.length}
            consentAccepted={consentAccepted}
            isSubmitting={isSubmitting}
            error={submitError}
            isDuplicate={isDuplicate}
            onToggleConsent={(accepted) => {
              setConsentAccepted(accepted);
              if (accepted) setSubmitError(null);
            }}
            onBack={() => {
              setQuestionIndex(SURVEY_QUESTIONS.length - 1);
              setStep('questions');
            }}
            onBackToIdentification={() => {
              setIsDuplicate(false);
              setStep('identification');
            }}
            onResetAll={handleResetAll}
            onSubmit={handleSubmitSurvey}
          />
        )}

        {step === 'thankyou' && <ThankYouStep dict={dict} onReset={handleResetAll} />}
      </main>
    </div>
  );
}
