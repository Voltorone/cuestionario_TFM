import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { getAdminDb, isFirebaseAdminConfigured } from '@/lib/firebaseAdmin';
import type { StoredSurveyResponse } from '@/types/survey';

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: 'No autorizado.' }, { status: 401 });
  }

  if (!isFirebaseAdminConfigured()) {
    return NextResponse.json({
      configured: false,
      stats: {
        total: 0,
        byRole: { student: 0, family: 0 },
        byLanguage: {},
        averageDurationSeconds: 0,
      },
      responses: [],
    });
  }

  try {
    const db = getAdminDb();
    const snapshot = await db
      .collection('responses')
      .orderBy('createdAt', 'desc')
      .get();

    const responses: StoredSurveyResponse[] = snapshot.docs.map(
      (doc) => doc.data() as StoredSurveyResponse
    );

    const byRole = { student: 0, family: 0 };
    const byLanguage: Record<string, number> = {};
    let totalDuration = 0;

    for (const item of responses) {
      if (item.role === 'student') byRole.student += 1;
      if (item.role === 'family') byRole.family += 1;
      byLanguage[item.selectedLanguage] = (byLanguage[item.selectedLanguage] || 0) + 1;
      totalDuration += Number(item.durationSeconds) || 0;
    }

    const averageDurationSeconds =
      responses.length > 0 ? Math.round(totalDuration / responses.length) : 0;

    return NextResponse.json({
      configured: true,
      stats: {
        total: responses.length,
        byRole,
        byLanguage,
        averageDurationSeconds,
      },
      responses,
    });
  } catch (error) {
    console.error('Error fetching admin responses:', error);
    return NextResponse.json(
      { error: 'Error al consultar Firestore.' },
      { status: 500 }
    );
  }
}
