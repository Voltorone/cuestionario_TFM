import type { Locale } from '@/i18n/config';

export type ParticipantRole = 'student' | 'family';

export type FamilyRelationCode = 'mother' | 'father' | 'legal_guardian' | 'other';

export type CourseCode =
  | 'primaria_5_6'
  | 'eso_1'
  | 'eso_2'
  | 'eso_3'
  | 'eso_4'
  | 'bach_1'
  | 'bach_2'
  | 'fp';

export type QuestionType =
  | 'likert'
  | 'single_choice'
  | 'multiple_choice'
  | 'short_text'
  | 'long_text'
  | 'slider';

export type QuestionIconName =
  | 'school'
  | 'users'
  | 'heart'
  | 'book'
  | 'message'
  | 'sparkles'
  | 'laptop'
  | 'shield'
  | 'clock'
  | 'compass'
  | 'award'
  | 'smile'
  | 'lightbulb'
  | 'home'
  | 'hand';

export interface QuestionOption {
  code: string;
}

export interface QuestionTranslation {
  text: string;
  helper?: string;
  placeholder?: string;
  options?: Record<string, string>;
  minLabel?: string;
  maxLabel?: string;
}

export interface SurveyQuestion {
  id: `q${string}`;
  type: QuestionType;
  required: boolean;
  icon: QuestionIconName;
  min?: number;
  max?: number;
  step?: number;
  options?: QuestionOption[];
  translations: Record<Locale, QuestionTranslation>;
}

export type AnswerValue = string | number | string[];

export interface IdentificationData {
  fullName: string;
  role: ParticipantRole | '';
  age: string;
  course: CourseCode | '';
  familyRelation: FamilyRelationCode | '';
}

export interface SurveySubmissionPayload {
  participantHash: string;
  durationSeconds: number;
  selectedLanguage: Locale;
  role: ParticipantRole;
  age: number | null;
  course: CourseCode;
  familyRelation: FamilyRelationCode | null;
  consentAccepted: boolean;
  consentTimestamp: string;
  answers: Record<string, AnswerValue>;
}

export interface StoredSurveyResponse {
  responseId: string;
  participantHash: string;
  createdAt: string;
  durationSeconds: number;
  selectedLanguage: Locale;
  role: ParticipantRole;
  age: number | null;
  course: CourseCode;
  familyRelation: FamilyRelationCode | null;
  consentAccepted: boolean;
  consentTimestamp: string;
  q01: string | number;
  q02: string | number;
  q03: string | number;
  q04: string | number;
  q05: string | number;
  q06: string | number;
  q07: string | number;
  q08: string | number;
  q09: string | number;
  q10: string | number;
  q11: string | number;
  q12: string | number;
  q13: string | number;
  q14: string | number;
  q15: string | number;
}
