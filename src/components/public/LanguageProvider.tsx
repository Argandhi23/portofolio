'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { pickLocalized, type Locale } from '@/lib/i18n/localized';
import { cn } from '@/lib/utils';

const STORAGE_KEY = 'argandhi_lang';

interface LanguageContextValue {
  lang: Locale;
  setLang: (next: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Locale>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLangState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = 'en';
      }
    } catch {
      document.documentElement.lang = 'en';
    }
  }, []);

  const setLang = useCallback((next: Locale) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage quota / privacy mode restrictions
    }
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

export function T({ en, id }: { en: ReactNode; id: ReactNode }) {
  const { lang } = useLanguage();
  return <>{lang === 'id' ? id : en}</>;
}

export function CmsText({
  value,
  fallbackEn = '',
  fallbackId = '',
}: {
  value: string | null | undefined;
  fallbackEn?: string;
  fallbackId?: string;
}) {
  const { lang } = useLanguage();
  const resolved = pickLocalized(value, lang);
  if (resolved) return <>{resolved}</>;
  return <>{lang === 'id' ? fallbackId || fallbackEn : fallbackEn}</>;
}

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn('inline-flex items-center select-none', className)}
    >
      {(['en', 'id'] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-label={code === 'en' ? 'English' : 'Bahasa Indonesia'}
          aria-pressed={lang === code}
          className={cn(
            'relative cursor-pointer px-2 py-2 font-semibold uppercase transition-opacity duration-300',
            'after:absolute after:inset-x-2 after:bottom-1 after:h-0.5 after:origin-left after:bg-current after:transition-transform after:duration-500 after:ease-out-expo',
            lang === code
              ? 'opacity-100 after:scale-x-100'
              : 'opacity-65 after:scale-x-0 hover:opacity-100'
          )}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
