import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { applyGoogleTranslateLanguage } from './googleTranslate';

export type Language = 'en' | 'id';

const LANGUAGE_STORAGE_KEY = 'language-preference';

interface LanguageContextValue {
  lang: Language;
  isId: boolean;
  setLang: (next: Language) => void;
  t: (en: string, id: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('lang')?.toLowerCase();
    if (fromQuery === 'id' || fromQuery === 'en') {
      return fromQuery;
    }
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch {
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      // Keep source lang="en" so Google Translate reliably treats untranslated English nodes as source text
      document.documentElement.lang = 'en';
      document.documentElement.dataset.lang = lang;
    }
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch {
    }
    void applyGoogleTranslateLanguage(lang);
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const t = useCallback((en: string, id: string) => (lang === 'id' ? id : en), [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      isId: lang === 'id',
      setLang,
      t,
    }),
    [lang, setLang, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      lang: 'en',
      isId: false,
      setLang: () => {},
      t: (en) => en,
    };
  }
  return ctx;
}
