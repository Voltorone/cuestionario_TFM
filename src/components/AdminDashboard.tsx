'use client';

import { useCallback, useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Clock,
  Copy,
  Download,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  Lock,
  LogOut,
  QrCode,
  RefreshCw,
  Users,
} from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '@/i18n/config';
import type { StoredSurveyResponse } from '@/types/survey';

interface AdminStats {
  total: number;
  byRole: { student: number; family: number };
  byLanguage: Record<string, number>;
  averageDurationSeconds: number;
}

export function AdminDashboard() {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [passwordConfigured, setPasswordConfigured] = useState(true);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [loadingData, setLoadingData] = useState(false);
  const [firebaseConfigured, setFirebaseConfigured] = useState(true);
  const [stats, setStats] = useState<AdminStats>({
    total: 0,
    byRole: { student: 0, family: 0 },
    byLanguage: {},
    averageDurationSeconds: 0,
  });
  const [responses, setResponses] = useState<StoredSurveyResponse[]>([]);

  // QR & Link state
  const [publicUrl, setPublicUrl] = useState('');
  const [qrPngUrl, setQrPngUrl] = useState('');
  const [qrSvgMarkup, setQrSvgMarkup] = useState('');
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      setPublicUrl(window.location.origin);
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!publicUrl) return;
    let cancelled = false;

    const generateQr = async () => {
      try {
        const png = await QRCode.toDataURL(publicUrl, {
          width: 1024,
          margin: 2,
          color: { dark: '#0f172a', light: '#ffffff' },
          errorCorrectionLevel: 'H',
        });
        const svg = await QRCode.toString(publicUrl, {
          type: 'svg',
          margin: 2,
          color: { dark: '#0f172a', light: '#ffffff' },
          errorCorrectionLevel: 'H',
        });
        if (!cancelled) {
          setQrPngUrl(png);
          setQrSvgMarkup(svg);
        }
      } catch (err) {
        console.error('QR generation error:', err);
      }
    };

    generateQr();
    return () => {
      cancelled = true;
    };
  }, [publicUrl]);

  const fetchResponses = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetch('/api/admin/responses', { cache: 'no-store' });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setFirebaseConfigured(Boolean(data.configured));
        setStats(data.stats);
        setResponses(data.responses || []);
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch('/api/admin/auth', { cache: 'no-store' });
        const data = await res.json();
        setPasswordConfigured(Boolean(data.configured));
        setAuthenticated(Boolean(data.authenticated));
        if (data.authenticated) {
          await fetchResponses();
        }
      } finally {
        setCheckingAuth(false);
      }
    };
    checkSession();
  }, [fetchResponses]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError(null);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Error de autenticación');
        return;
      }
      setAuthenticated(true);
      setPassword('');
      await fetchResponses();
    } catch {
      setAuthError('Error de conexión con el servidor.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setResponses([]);
  };

  const handleCopyUrl = async () => {
    if (!publicUrl) return;
    await navigator.clipboard.writeText(publicUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleDownloadSvg = () => {
    if (!qrSvgMarkup) return;
    const blob = new Blob([qrSvgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cuestionario_qr.svg';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadPng = () => {
    if (!qrPngUrl) return;
    const link = document.createElement('a');
    link.href = qrPngUrl;
    link.download = 'cuestionario_qr_1024px.png';
    link.click();
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-200 flex items-center justify-center text-teal-700 mb-5">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Panel de Administración</h1>
          <p className="text-slate-600 text-sm mt-1 mb-6">
            Introduce la contraseña definida en <code className="bg-slate-100 px-1.5 py-0.5 rounded">ADMIN_PASSWORD</code> para acceder a los resultados y al generador QR.
          </p>

          {!passwordConfigured && (
            <div className="mb-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm">
              La variable <code className="font-mono font-bold">ADMIN_PASSWORD</code> no está configurada en el servidor.
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-password" className="block text-sm font-semibold text-slate-800 mb-1.5">
                Contraseña
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl border-2 border-slate-200 focus:border-teal-600 bg-slate-50/50 focus:bg-white text-slate-900"
              />
            </div>

            {authError && (
              <p role="alert" className="text-sm font-medium text-rose-700">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn || !passwordConfigured}
              className="w-full min-h-[50px] rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold transition-colors disabled:opacity-50 cursor-pointer"
            >
              {loggingIn ? 'Verificando...' : 'Acceder al panel'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-14">
      {/* Cabecera */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              Panel de Administración · Cuestionario TFM
            </h1>
            <p className="text-sm text-slate-500">
              Seguimiento en tiempo real, exportación estadística y difusión QR
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={fetchResponses}
              disabled={loadingData}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Actualizar</span>
            </button>

            <a
              href="/api/admin/export"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold shadow-xs"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Exportar CSV (UTF-8 BOM)</span>
            </a>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-rose-50 hover:text-rose-700 text-sm font-semibold text-slate-600 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Salir</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {!firebaseConfigured && (
          <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950">
            <p className="font-bold">Firebase Admin no está configurado todavía</p>
            <p className="text-sm mt-1">
              Configura <code className="font-mono">FIREBASE_PROJECT_ID</code>,{' '}
              <code className="font-mono">FIREBASE_CLIENT_EMAIL</code> y{' '}
              <code className="font-mono">FIREBASE_PRIVATE_KEY</code> para guardar y consultar respuestas en Firestore.
            </p>
          </div>
        )}

        {/* Tarjetas de resumen */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500 text-sm font-medium">
              <span>Total de respuestas</span>
              <Users className="w-5 h-5 text-teal-700" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">{stats.total}</div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500 text-sm font-medium">
              <span>Alumnado</span>
              <GraduationCap className="w-5 h-5 text-sky-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">{stats.byRole.student}</div>
            <div className="text-xs text-slate-500 mt-1">
              {stats.total > 0 ? Math.round((stats.byRole.student / stats.total) * 100) : 0}% del total
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500 text-sm font-medium">
              <span>Familias</span>
              <Users className="w-5 h-5 text-amber-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">{stats.byRole.family}</div>
            <div className="text-xs text-slate-500 mt-1">
              {stats.total > 0 ? Math.round((stats.byRole.family / stats.total) * 100) : 0}% del total
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs">
            <div className="flex items-center justify-between text-slate-500 text-sm font-medium">
              <span>Duración media</span>
              <Clock className="w-5 h-5 text-indigo-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">
              {stats.averageDurationSeconds}s
            </div>
            <div className="text-xs text-slate-500 mt-1">Tiempo medio por participante</div>
          </div>
        </section>

        {/* Desglose por idioma + Generador QR */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Desglose por idioma */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs">
            <div className="flex items-center gap-2.5 mb-5">
              <Globe className="w-5 h-5 text-teal-700" />
              <h2 className="text-lg font-bold text-slate-900">Desglose por idioma</h2>
            </div>

            <div className="space-y-3">
              {SUPPORTED_LANGUAGES.map((lang) => {
                const count = stats.byLanguage[lang.code] || 0;
                const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                return (
                  <div key={lang.code} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-slate-800">
                        {lang.nativeName}{' '}
                        <span className="text-xs text-slate-500 uppercase">({lang.isoBadge})</span>
                      </span>
                      <span className="font-bold text-slate-900">
                        {count} <span className="text-slate-400 font-normal">({pct}%)</span>
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-teal-600 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Generador de enlace y QR */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs">
            <div className="flex items-center gap-2.5 mb-4">
              <QrCode className="w-5 h-5 text-teal-700" />
              <h2 className="text-lg font-bold text-slate-900">Enlace público y Código QR</h2>
            </div>

            <div className="mb-4">
              <label htmlFor="public-url" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                URL del cuestionario
              </label>
              <div className="flex gap-2">
                <input
                  id="public-url"
                  type="url"
                  value={publicUrl}
                  onChange={(e) => setPublicUrl(e.target.value)}
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm text-slate-800 bg-slate-50"
                />
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 cursor-pointer"
                >
                  {copiedUrl ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedUrl ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 pt-2">
              <div className="w-44 h-44 rounded-2xl border border-slate-200 bg-white p-2 flex items-center justify-center shrink-0">
                {qrPngUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrPngUrl}
                    alt="Código QR del cuestionario"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="text-xs text-slate-400">Generando QR...</div>
                )}
              </div>

              <div className="space-y-3 flex-1 w-full">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Descarga el código QR en alta resolución para imprimirlo en carteles, circulares para familias o proyectarlo en el aula.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadPng}
                    disabled={!qrPngUrl}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Descargar PNG (HD)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSvg}
                    disabled={!qrSvgMarkup}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Descargar SVG (Vector)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Últimas respuestas */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 shadow-2xs">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Últimas respuestas registradas ({responses.length})
          </h2>

          {responses.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              Aún no hay respuestas registradas en la base de datos.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="py-3 pr-4">Fecha</th>
                    <th className="py-3 pr-4">Idioma</th>
                    <th className="py-3 pr-4">Perfil</th>
                    <th className="py-3 pr-4">Curso</th>
                    <th className="py-3 pr-4">Duración</th>
                    <th className="py-3">ID Respuesta</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {responses.slice(0, 20).map((item) => (
                    <tr key={item.responseId} className="hover:bg-slate-50/70">
                      <td className="py-3 pr-4 text-slate-700 whitespace-nowrap">
                        {new Date(item.createdAt).toLocaleString('es-ES')}
                      </td>
                      <td className="py-3 pr-4 font-semibold uppercase text-teal-700">
                        {item.selectedLanguage}
                      </td>
                      <td className="py-3 pr-4 text-slate-800">
                        {item.role === 'student' ? 'Alumno/a' : 'Familiar'}
                      </td>
                      <td className="py-3 pr-4 text-slate-700 font-mono text-xs">{item.course}</td>
                      <td className="py-3 pr-4 text-slate-700">{item.durationSeconds}s</td>
                      <td className="py-3 text-slate-400 font-mono text-xs">
                        {item.responseId.slice(0, 8)}...
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
