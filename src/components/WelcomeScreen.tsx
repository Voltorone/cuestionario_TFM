'use client';

import { Globe } from 'lucide-react';
import { SUPPORTED_LANGUAGES, type Locale } from '@/i18n/config';

interface WelcomeScreenProps {
  onSelectLanguage: (locale: Locale) => void;
}

export function WelcomeScreen({ onSelectLanguage }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:py-12 bg-gradient-to-b from-teal-50/70 via-slate-50 to-sky-50/50">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-sm border border-slate-200/80 p-6 sm:p-10 animate-fade-slide">
        {/* Ilustración universal sin texto: escuela, comunidad y diálogo */}
        <div className="flex justify-center mb-6">
          <div className="relative w-56 h-40 sm:w-64 sm:h-44 animate-float-slow" aria-hidden="true">
            <svg
              viewBox="0 0 280 190"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              {/* Fondo suave */}
              <circle cx="140" cy="98" r="80" fill="#CCFBF1" opacity="0.55" />
              <circle cx="75" cy="65" r="28" fill="#E0F2FE" opacity="0.8" />
              <circle cx="212" cy="70" r="24" fill="#FEF3C7" opacity="0.8" />

              {/* Edificio escolar estilizado */}
              <rect x="85" y="76" width="110" height="74" rx="10" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
              <path d="M74 82L140 42L206 82" stroke="#0F766E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="#F0FDFA" />
              <circle cx="140" cy="64" r="7" fill="#F59E0B" />
              <rect x="128" y="114" width="24" height="36" rx="4" fill="#0D9488" />
              <rect x="98" y="92" width="18" height="16" rx="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
              <rect x="164" y="92" width="18" height="16" rx="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />

              {/* Bocadillo de diálogo izquierdo */}
              <rect x="28" y="42" width="44" height="28" rx="12" fill="#0284C7" />
              <circle cx="42" cy="56" r="2.5" fill="#FFFFFF" />
              <circle cx="50" cy="56" r="2.5" fill="#FFFFFF" />
              <circle cx="58" cy="56" r="2.5" fill="#FFFFFF" />

              {/* Bocadillo de diálogo derecho */}
              <rect x="208" y="48" width="44" height="28" rx="12" fill="#0D9488" />
              <path d="M220 62H240" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

              {/* Personas / comunidad */}
              <circle cx="58" cy="128" r="10" fill="#F59E0B" />
              <path d="M43 152C43 143.716 49.7157 137 58 137C66.2843 137 73 143.716 73 152" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />

              <circle cx="222" cy="128" r="10" fill="#0284C7" />
              <path d="M207 152C207 143.716 213.716 137 222 137C230.284 137 237 143.716 237 152" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />

              {/* Línea base */}
              <path d="M32 152H248" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Icono universal de selección de idioma (sin texto) */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 border border-teal-200">
            <Globe className="w-6 h-6" aria-hidden="true" />
          </div>
        </div>

        {/* Selector visual de los 7 idiomas */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
          role="group"
          aria-label="Language selection"
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              dir={lang.dir}
              lang={lang.code}
              onClick={() => onSelectLanguage(lang.code)}
              className={`group flex items-center justify-between w-full min-h-[64px] px-5 py-3.5 rounded-2xl border-2 transition-all duration-150 active:scale-[0.98] shadow-xs cursor-pointer ${lang.accentColor}`}
            >
              <div className="flex items-center gap-3.5">
                <span
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/90 border border-black/10 font-bold text-lg shadow-2xs shrink-0"
                  aria-hidden="true"
                >
                  {lang.symbol}
                </span>
                <span className="text-lg sm:text-xl font-bold tracking-tight">
                  {lang.nativeName}
                </span>
              </div>

              <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-white/80 border border-black/10 text-xs font-bold tracking-wider uppercase shrink-0">
                {lang.isoBadge}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
