import type { Locale } from './config';
import es from './locales/es.json';
import ca from './locales/ca.json';
import ar from './locales/ar.json';
import ro from './locales/ro.json';
import zh from './locales/zh.json';
import en from './locales/en.json';
import fr from './locales/fr.json';

export type Dictionary = typeof es;

const dictionaries: Record<Locale, Dictionary> = {
  es,
  ca,
  ar,
  ro,
  zh,
  en,
  fr,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.es;
}
