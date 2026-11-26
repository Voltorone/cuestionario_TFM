import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { getAdminDb, isFirebaseAdminConfigured } from '@/lib/firebaseAdmin';
import { SURVEY_QUESTIONS } from '@/data/questions';
import type { AnswerValue, StoredSurveyResponse, SurveySubmissionPayload } from '@/types/survey';

const VALID_LANGUAGES = new Set(['es', 'ca', 'ar', 'ro', 'zh', 'en', 'fr']);
const VALID_ROLES = new Set(['student', 'family']);

function formatAnswerForStorage(value: AnswerValue | undefined): string | number {
  if (value === undefined || value === null) return '';
  if (Array.isArray(value)) {
    return value.join('; ');
  }
  if (typeof value === 'number') {
    return value;
  }
  return String(value).trim();
}

export async function POST(request: Request) {
  try {
    if (!isFirebaseAdminConfigured()) {
      return NextResponse.json(
        {
          code: 'SERVER_NOT_CONFIGURED',
          message: 'Firebase Admin credentials are not configured on the server.',
        },
        { status: 503 }
      );
    }

    const body = (await request.json()) as Partial<SurveySubmissionPayload>;

    if (
      !body.participantHash ||
      typeof body.participantHash !== 'string' ||
      !/^[a-f0-9]{64}$/i.test(body.participantHash)
    ) {
      return NextResponse.json(
        { code: 'INVALID_HASH', message: 'Invalid participant hash.' },
        { status: 400 }
      );
    }

    if (!body.selectedLanguage || !VALID_LANGUAGES.has(body.selectedLanguage)) {
      return NextResponse.json(
        { code: 'INVALID_LANGUAGE', message: 'Invalid language.' },
        { status: 400 }
      );
    }

    if (!body.role || !VALID_ROLES.has(body.role)) {
      return NextResponse.json(
        { code: 'INVALID_ROLE', message: 'Invalid role.' },
        { status: 400 }
      );
    }

    if (!body.course) {
      return NextResponse.json(
        { code: 'INVALID_COURSE', message: 'Course is required.' },
        { status: 400 }
      );
    }

    if (body.consentAccepted !== true) {
      return NextResponse.json(
        { code: 'CONSENT_REQUIRED', message: 'Informed consent must be accepted.' },
        { status: 400 }
      );
    }

    const db = getAdminDb();
    const hashRef = db.collection('participant_hashes').doc(body.participantHash);
    const responseId = crypto.randomUUID();
    const responseRef = db.collection('responses').doc(responseId);
    const nowIso = new Date().toISOString();

    const flatAnswers: Record<string, string | number> = {};
    for (const q of SURVEY_QUESTIONS) {
      flatAnswers[q.id] = formatAnswerForStorage(body.answers?.[q.id]);
    }

    const documentData: StoredSurveyResponse = {
      responseId,
      participantHash: body.participantHash,
      createdAt: nowIso,
      durationSeconds: Math.max(0, Math.round(Number(body.durationSeconds) || 0)),
      selectedLanguage: body.selectedLanguage,
      role: body.role,
      age: body.role === 'student' && body.age !== null && body.age !== undefined ? Number(body.age) : null,
      course: body.course,
      familyRelation: body.role === 'family' ? body.familyRelation ?? 'other' : null,
      consentAccepted: true,
      consentTimestamp: body.consentTimestamp || nowIso,
      q01: flatAnswers.q01 ?? '',
      q02: flatAnswers.q02 ?? '',
      q03: flatAnswers.q03 ?? '',
      q04: flatAnswers.q04 ?? '',
      q05: flatAnswers.q05 ?? '',
      q06: flatAnswers.q06 ?? '',
      q07: flatAnswers.q07 ?? '',
      q08: flatAnswers.q08 ?? '',
      q09: flatAnswers.q09 ?? '',
      q10: flatAnswers.q10 ?? '',
      q11: flatAnswers.q11 ?? '',
      q12: flatAnswers.q12 ?? '',
      q13: flatAnswers.q13 ?? '',
      q14: flatAnswers.q14 ?? '',
      q15: flatAnswers.q15 ?? '',
    };

    const result = await db.runTransaction(async (tx) => {
      const existingHash = await tx.get(hashRef);
      if (existingHash.exists) {
        return { duplicate: true as const };
      }

      tx.set(hashRef, {
        createdAt: nowIso,
        responseId,
      });
      tx.set(responseRef, documentData);

      return { duplicate: false as const };
    });

    if (result.duplicate) {
      return NextResponse.json(
        {
          code: 'DUPLICATE_PARTICIPANT',
          message: 'A response for this participant already exists.',
        },
        { status: 409 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        responseId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error submitting survey response:', error);
    return NextResponse.json(
      { code: 'INTERNAL_ERROR', message: 'Failed to store survey response.' },
      { status: 500 }
    );
  }
}
