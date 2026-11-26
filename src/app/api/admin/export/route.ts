import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { getAdminDb, isFirebaseAdminConfigured } from '@/lib/firebaseAdmin';
import { SURVEY_QUESTIONS } from '@/data/questions';
import type { StoredSurveyResponse } from '@/types/survey';

function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) return '';
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });
  }

  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json(
      { error: 'Firebase Admin no está configurado.' },
      { status: 503 }
    );
  }

  try {
    const db = getAdminDb();
    const snapshot = await db
      .collection('responses')
      .orderBy('createdAt', 'desc')
      .get();

    const questionIds = SURVEY_QUESTIONS.map((q) => q.id);
    const headers = [
      'responseId',
      'participantHash',
      'createdAt',
      'durationSeconds',
      'selectedLanguage',
      'role',
      'age',
      'course',
      'familyRelation',
      'consentAccepted',
      'consentTimestamp',
      ...questionIds,
    ];

    const rows: string[] = [headers.join(',')];

    for (const doc of snapshot.docs) {
      const data = doc.data() as StoredSurveyResponse & Record<string, unknown>;
      const row = [
        escapeCsvCell(data.responseId),
        escapeCsvCell(data.participantHash),
        escapeCsvCell(data.createdAt),
        escapeCsvCell(data.durationSeconds),
        escapeCsvCell(data.selectedLanguage),
        escapeCsvCell(data.role),
        escapeCsvCell(data.age),
        escapeCsvCell(data.course),
        escapeCsvCell(data.familyRelation),
        escapeCsvCell(data.consentAccepted),
        escapeCsvCell(data.consentTimestamp),
        ...questionIds.map((qId) => escapeCsvCell(data[qId] as string | number | undefined)),
      ];
      rows.push(row.join(','));
    }

    // UTF-8 BOM (\uFEFF) para compatibilidad total con Excel (acentos, árabe y chino)
    const csvContent = '\uFEFF' + rows.join('\r\n');
    const dateStamp = new Date().toISOString().slice(0, 10);

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="cuestionario_respuestas_${dateStamp}.csv"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('Error exporting CSV:', error);
    return NextResponse.json(
      { error: 'Error al exportar CSV.' },
      { status: 500 }
    );
  }
}
