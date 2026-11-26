export type Locale = 'es' | 'ca' | 'ar' | 'ro' | 'zh' | 'en' | 'fr';

export interface LanguageOption {
  code: Locale;
  nativeName: string;
  isoBadge: string;
  dir: 'ltr' | 'rtl';
  accentColor: string;
  symbol: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: 'es',
    nativeName: 'Español',
    isoBadge: 'ES',
    dir: 'ltr',
    accentColor: 'bg-sky-50 text-sky-900 border-sky-200 hover:border-sky-500',
    symbol: 'Aa',
  },
  {
    code: 'ca',
    nativeName: 'Valencià',
    isoBadge: 'CA',
    dir: 'ltr',
    accentColor: 'bg-amber-50 text-amber-900 border-amber-200 hover:border-amber-500',
    symbol: 'Àà',
  },
  {
    code: 'ar',
    nativeName: 'العربية',
    isoBadge: 'AR',
    dir: 'rtl',
    accentColor: 'bg-emerald-50 text-emerald-900 border-emerald-200 hover:border-emerald-500',
    symbol: 'ع',
  },
  {
    code: 'ro',
    nativeName: 'Română',
    isoBadge: 'RO',
    dir: 'ltr',
    accentColor: 'bg-indigo-50 text-indigo-900 border-indigo-200 hover:border-indigo-500',
    symbol: 'Ăă',
  },
  {
    code: 'zh',
    nativeName: '中文',
    isoBadge: 'ZH',
    dir: 'ltr',
    accentColor: 'bg-rose-50 text-rose-900 border-rose-200 hover:border-rose-500',
    symbol: '文',
  },
  {
    code: 'en',
    nativeName: 'English',
    isoBadge: 'EN',
    dir: 'ltr',
    accentColor: 'bg-teal-50 text-teal-900 border-teal-200 hover:border-teal-500',
    symbol: 'En',
  },
  {
    code: 'fr',
    nativeName: 'Français',
    isoBadge: 'FR',
    dir: 'ltr',
    accentColor: 'bg-slate-100 text-slate-900 border-slate-300 hover:border-slate-500',
    symbol: 'Fr',
  },
];

export function isRtlLocale(locale: Locale): boolean {
  return locale === 'ar';
}

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return isRtlLocale(locale) ? 'rtl' : 'ltr';
}
