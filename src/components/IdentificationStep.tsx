'use client';

import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Lock,
  UserCheck,
  Users,
} from 'lucide-react';
import type { Dictionary } from '@/i18n/dictionary';
import type {
  CourseCode,
  FamilyRelationCode,
  IdentificationData,
  ParticipantRole,
} from '@/types/survey';

const COURSE_CODES: CourseCode[] = [
  'primaria_5_6',
  'eso_1',
  'eso_2',
  'eso_3',
  'eso_4',
  'bach_1',
  'bach_2',
  'fp',
];

const FAMILY_RELATION_CODES: FamilyRelationCode[] = [
  'mother',
  'father',
  'legal_guardian',
  'other',
];

interface IdentificationStepProps {
  dict: Dictionary;
  isRtl: boolean;
  data: IdentificationData;
  errors: Record<string, string>;
  onChange: (updated: IdentificationData) => void;
  onBackToWelcome: () => void;
  onNext: () => void;
}

export function IdentificationStep({
  dict,
  isRtl,
  data,
  errors,
  onChange,
  onBackToWelcome,
  onNext,
}: IdentificationStepProps) {
  const t = dict.identification;
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;

  const handleRoleSelect = (role: ParticipantRole) => {
    onChange({
      ...data,
      role,
      age: role === 'family' ? '' : data.age,
      familyRelation: role === 'student' ? '' : data.familyRelation,
    });
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8 animate-fade-slide">
      <div className="flex items-start gap-3.5 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
          <UserCheck className="w-6 h-6" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t.title}</h1>
          <p className="text-slate-600 mt-1 text-base leading-relaxed">{t.subtitle}</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Nombre y apellidos / identificador */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-base font-semibold text-slate-900 mb-2"
          >
            {t.fullNameLabel} <span className="text-rose-600">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            value={data.fullName}
            onChange={(e) => onChange({ ...data, fullName: e.target.value })}
            placeholder={t.fullNamePlaceholder}
            autoComplete="name"
            className={`w-full min-h-[54px] px-4 py-3 rounded-xl border-2 text-base bg-slate-50/50 text-slate-900 placeholder:text-slate-400 transition-colors ${
              errors.fullName
                ? 'border-rose-500 bg-rose-50/30'
                : 'border-slate-200 focus:border-teal-600 focus:bg-white'
            }`}
          />
          <p className="mt-2 text-sm text-slate-500 flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-teal-600 shrink-0" aria-hidden="true" />
            <span>{t.fullNameHelper}</span>
          </p>
          {errors.fullName && (
            <p role="alert" className="mt-2 text-sm font-medium text-rose-700 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Selector de perfil */}
        <div>
          <span className="block text-base font-semibold text-slate-900 mb-3">
            {t.roleLabel} <span className="text-rose-600">*</span>
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5" role="radiogroup" aria-label={t.roleLabel}>
            <button
              type="button"
              role="radio"
              aria-checked={data.role === 'student'}
              onClick={() => handleRoleSelect('student')}
              className={`flex items-center gap-4 p-4 rounded-2xl border-2 text-start transition-all min-h-[76px] cursor-pointer active:scale-[0.99] ${
                data.role === 'student'
                  ? 'border-teal-600 bg-teal-50/80 text-teal-950 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  data.role === 'student'
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <GraduationCap className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <div className="font-bold text-base">{t.roles.student}</div>
                <div className="text-sm text-slate-600">{t.roles.studentDesc}</div>
              </div>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={data.role === 'family'}
              onClick={() => handleRoleSelect('family')}
              className={`flex items-center gap-4 p-4 rounded-2xl border-2 text-start transition-all min-h-[76px] cursor-pointer active:scale-[0.99] ${
                data.role === 'family'
                  ? 'border-teal-600 bg-teal-50/80 text-teal-950 shadow-xs'
                  : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  data.role === 'family'
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                <Users className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <div className="font-bold text-base">{t.roles.family}</div>
                <div className="text-sm text-slate-600">{t.roles.familyDesc}</div>
              </div>
            </button>
          </div>
          {errors.role && (
            <p role="alert" className="mt-2 text-sm font-medium text-rose-700 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{errors.role}</span>
            </p>
          )}
        </div>

        {/* Campos condicionales para ALUMNO/A */}
        {data.role === 'student' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 animate-fade-slide">
            <div>
              <label htmlFor="age" className="block text-base font-semibold text-slate-900 mb-2">
                {t.ageLabel} <span className="text-rose-600">*</span>
              </label>
              <input
                id="age"
                type="number"
                inputMode="numeric"
                min={6}
                max={25}
                value={data.age}
                onChange={(e) => onChange({ ...data, age: e.target.value })}
                placeholder={t.agePlaceholder}
                className={`w-full min-h-[54px] px-4 py-3 rounded-xl border-2 text-base bg-slate-50/50 text-slate-900 ${
                  errors.age
                    ? 'border-rose-500 bg-rose-50/30'
                    : 'border-slate-200 focus:border-teal-600 focus:bg-white'
                }`}
              />
              {errors.age && (
                <p role="alert" className="mt-2 text-sm font-medium text-rose-700 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errors.age}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="course-student" className="block text-base font-semibold text-slate-900 mb-2">
                {t.courseLabel} <span className="text-rose-600">*</span>
              </label>
              <select
                id="course-student"
                value={data.course}
                onChange={(e) => onChange({ ...data, course: e.target.value as CourseCode | '' })}
                className={`w-full min-h-[54px] px-4 py-3 rounded-xl border-2 text-base bg-slate-50/50 text-slate-900 ${
                  errors.course
                    ? 'border-rose-500 bg-rose-50/30'
                    : 'border-slate-200 focus:border-teal-600 focus:bg-white'
                }`}
              >
                <option value="">{t.coursePlaceholder}</option>
                {COURSE_CODES.map((code) => (
                  <option key={code} value={code}>
                    {t.courses[code]}
                  </option>
                ))}
              </select>
              {errors.course && (
                <p role="alert" className="mt-2 text-sm font-medium text-rose-700 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errors.course}</span>
                </p>
              )}
            </div>
          </div>
        )}

        {/* Campos condicionales para FAMILIAR */}
        {data.role === 'family' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 animate-fade-slide">
            <div>
              <label htmlFor="familyRelation" className="block text-base font-semibold text-slate-900 mb-2">
                {t.familyRelationLabel} <span className="text-rose-600">*</span>
              </label>
              <select
                id="familyRelation"
                value={data.familyRelation}
                onChange={(e) =>
                  onChange({ ...data, familyRelation: e.target.value as FamilyRelationCode | '' })
                }
                className={`w-full min-h-[54px] px-4 py-3 rounded-xl border-2 text-base bg-slate-50/50 text-slate-900 ${
                  errors.familyRelation
                    ? 'border-rose-500 bg-rose-50/30'
                    : 'border-slate-200 focus:border-teal-600 focus:bg-white'
                }`}
              >
                <option value="">{t.coursePlaceholder}</option>
                {FAMILY_RELATION_CODES.map((code) => (
                  <option key={code} value={code}>
                    {t.familyRelations[code]}
                  </option>
                ))}
              </select>
              {errors.familyRelation && (
                <p role="alert" className="mt-2 text-sm font-medium text-rose-700 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errors.familyRelation}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="course-family" className="block text-base font-semibold text-slate-900 mb-2">
                {t.studentCourseLabel} <span className="text-rose-600">*</span>
              </label>
              <select
                id="course-family"
                value={data.course}
                onChange={(e) => onChange({ ...data, course: e.target.value as CourseCode | '' })}
                className={`w-full min-h-[54px] px-4 py-3 rounded-xl border-2 text-base bg-slate-50/50 text-slate-900 ${
                  errors.course
                    ? 'border-rose-500 bg-rose-50/30'
                    : 'border-slate-200 focus:border-teal-600 focus:bg-white'
                }`}
              >
                <option value="">{t.coursePlaceholder}</option>
                {COURSE_CODES.map((code) => (
                  <option key={code} value={code}>
                    {t.courses[code]}
                  </option>
                ))}
              </select>
              {errors.course && (
                <p role="alert" className="mt-2 text-sm font-medium text-rose-700 flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errors.course}</span>
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Navegación */}
      <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToWelcome}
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
