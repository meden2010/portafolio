import { useEffect, useState } from 'react';
import {
  ChevronDown,
  FileText,
  Globe,
  Mail,
  Moon,
  RotateCcw,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { usePreferences } from '../../state/PreferencesContext';
import { useWindowManager } from '../../state/WindowManagerContext';
import { getQuickOpenShortcut } from '../../utils/platform';

interface TopBarProps {
  visible: boolean;
  onReplayIntro: () => void;
  onOpenCvModal: () => void;
  onOpenQuickLauncher: () => void;
}

export function TopBar({ visible, onReplayIntro, onOpenCvModal, onOpenQuickLauncher }: TopBarProps) {
  const { theme, toggleTheme, locale, toggleLocale, content } = usePreferences();
  const { openApp, openCount, closeAllWindows } = useWindowManager();
  const [clock, setClock] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString(locale === 'es' ? 'es-MX' : 'en-US', {
          weekday: 'short',
          hour: '2-digit',
          minute: '2-digit',
        })
      );
    };
    updateClock();
    const id = window.setInterval(updateClock, 15_000);
    return () => window.clearInterval(id);
  }, [locale]);

  const primaryCv =
    locale === 'es' ? content.profile.cvFiles.modern_es : content.profile.cvFiles.modern_en;
  const themeLabel = theme === 'dark' ? content.ui.topBar.themeDark : content.ui.topBar.themeLight;
  const shortcutLabel = getQuickOpenShortcut();

  return (
    <header
      className={`os-topbar ${visible ? '' : 'is-hidden'}`}
      data-testid="os-topbar"
    >
      <div className="topbar-left">
        <button
          type="button"
          className="topbar-brand"
          onClick={() => openApp('about', { locale })}
        >
          <span className="topbar-brand-dot" aria-hidden="true" />
          <span>{content.profile.shortName}</span>
        </button>

        <button
          type="button"
          className="topbar-btn topbar-hide-mobile"
          onClick={() => openApp('contact')}
        >
          <Mail size={13} aria-hidden="true" />
          <span>{content.ui.topBar.contact}</span>
        </button>

        <div className="topbar-cv-group">
          <a
            className="topbar-btn topbar-cv-primary"
            href={primaryCv}
            target="_blank"
            rel="noreferrer"
            data-testid="topbar-cv-primary"
            title={
              locale === 'es'
                ? 'Descargar CV Moderno (ES)'
                : 'Download Modern Resume (EN)'
            }
          >
            <FileText size={13} aria-hidden="true" />
            <span>{content.ui.topBar.resume}</span>
          </a>
          <button
            type="button"
            className="topbar-btn topbar-cv-more"
            onClick={onOpenCvModal}
            data-testid="topbar-cv-more"
            aria-label={
              locale === 'es'
                ? 'Otras versiones de CV (ATS y Moderno, ES/EN)'
                : 'Other resume versions (ATS & Modern, ES/EN)'
            }
            title={locale === 'es' ? 'Otras versiones (4 CVs)' : 'Other versions (4 CVs)'}
          >
            <ChevronDown size={13} aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          className="topbar-btn topbar-hide-mobile"
          onClick={onReplayIntro}
          title={
            locale === 'es'
              ? 'Reproducir intro 3D (mantiene tus ventanas abiertas)'
              : 'Replay 3D intro (keeps your open windows)'
          }
        >
          <RotateCcw size={13} aria-hidden="true" />
          <span>{content.ui.topBar.replay3d}</span>
        </button>

        {openCount >= 2 && (
          <button
            type="button"
            className="topbar-btn topbar-close-all topbar-hide-mobile"
            onClick={closeAllWindows}
            data-testid="close-all-windows"
          >
            <X size={13} aria-hidden="true" />
            <span>{locale === 'es' ? 'Cerrar todo' : 'Close all'}</span>
          </button>
        )}
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="topbar-btn topbar-hide-mobile"
          onClick={onOpenQuickLauncher}
          data-testid="topbar-quick-launcher"
          title={
            locale === 'es'
              ? `Buscar y atajos (${shortcutLabel})`
              : `Search & shortcuts (${shortcutLabel})`
          }
        >
          <Search size={13} aria-hidden="true" />
          <span>{locale === 'es' ? 'Buscar' : 'Search'}</span>
          <span className="kbd-hint" aria-hidden="true">{shortcutLabel}</span>
        </button>
        <button
          type="button"
          className="topbar-btn topbar-pill"
          onClick={toggleTheme}
          data-testid="theme-toggle"
          title={locale === 'es' ? 'Cambiar tema claro/oscuro' : 'Switch light/dark theme'}
        >
          {theme === 'dark' ? (
            <Moon size={13} aria-hidden="true" />
          ) : (
            <Sun size={13} aria-hidden="true" />
          )}
          <span>{themeLabel}</span>
          <span className="sr-only">
            {locale === 'es' ? ' — Cambiar tema' : ' — Switch theme'}
          </span>
        </button>

        <button
          type="button"
          className="topbar-btn topbar-pill"
          onClick={toggleLocale}
          data-testid="locale-toggle"
          title={locale === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish'}
        >
          <Globe size={13} aria-hidden="true" />
          <span>{locale.toUpperCase()}</span>
          <span className="sr-only">
            {locale === 'es' ? ' — Cambiar idioma' : ' — Switch language'}
          </span>
        </button>

        <span className="topbar-clock topbar-hide-mobile">{clock}</span>
      </div>
    </header>
  );
}
