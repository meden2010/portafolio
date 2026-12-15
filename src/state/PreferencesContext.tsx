import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import type { Locale, PortfolioContent, ThemeMode } from '../types/portfolio';

interface PreferencesContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  content: PortfolioContent;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const THEME_KEY = 'saul-os-theme';
const LOCALE_KEY = 'saul-os-locale';

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });

  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'es';
    const saved = window.localStorage.getItem(LOCALE_KEY);
    if (saved === 'es' || saved === 'en') return saved;
    return 'es';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', locale);
    window.localStorage.setItem(LOCALE_KEY, locale);
  }, [locale]);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      theme,
      setTheme: setThemeState,
      toggleTheme: () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark')),
      locale,
      setLocale: setLocaleState,
      toggleLocale: () => setLocaleState((prev) => (prev === 'es' ? 'en' : 'es')),
      content: PORTFOLIO_DATA[locale],
    }),
    [theme, locale]
  );

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used within PreferencesProvider');
  }
  return ctx;
}
