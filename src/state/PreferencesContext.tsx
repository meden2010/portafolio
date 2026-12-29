import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import type { Locale, PortfolioContent, ThemeMode } from '../types/portfolio';

interface PreferencesContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  themeTransitioning: boolean;
  localeTransitioning: boolean;
  content: PortfolioContent;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

const THEME_KEY = 'saul-os-theme';
const LOCALE_KEY = 'saul-os-locale';

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeRaw] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage restrictions
    }
    return 'dark';
  });

  const [locale, setLocaleRaw] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'es';
    try {
      const saved = window.localStorage.getItem(LOCALE_KEY);
      if (saved === 'es' || saved === 'en') return saved;
    } catch {
      // Ignore storage restrictions
    }
    return 'es';
  });

  const [themeTransitioning, setThemeTransitioning] = useState(false);
  const [localeTransitioning, setLocaleTransitioning] = useState(false);
  const themeTimer = useRef<number | null>(null);
  const localeTimer = useRef<number | null>(null);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeTransitioning(true);
    setThemeRaw(next);
    if (themeTimer.current) window.clearTimeout(themeTimer.current);
    themeTimer.current = window.setTimeout(() => setThemeTransitioning(false), 380);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleTransitioning(true);
    setLocaleRaw(next);
    if (localeTimer.current) window.clearTimeout(localeTimer.current);
    localeTimer.current = window.setTimeout(() => setLocaleTransitioning(false), 260);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0e1014' : '#b7beb1');
    }
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('lang', locale);
    try {
      window.localStorage.setItem(LOCALE_KEY, locale);
    } catch {
      // Ignore storage restrictions
    }
  }, [locale]);

  useEffect(() => {
    return () => {
      if (themeTimer.current) window.clearTimeout(themeTimer.current);
      if (localeTimer.current) window.clearTimeout(localeTimer.current);
    };
  }, []);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
      locale,
      setLocale,
      toggleLocale: () => setLocale(locale === 'es' ? 'en' : 'es'),
      themeTransitioning,
      localeTransitioning,
      content: PORTFOLIO_DATA[locale],
    }),
    [theme, locale, setTheme, setLocale, themeTransitioning, localeTransitioning]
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
