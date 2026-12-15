import { useEffect, useState } from 'react';
import { FileText, Globe, Mail, Moon, RotateCcw, Sun } from 'lucide-react';
import { usePreferences } from '../../state/PreferencesContext';
import { useWindowManager } from '../../state/WindowManagerContext';

interface TopBarProps {
  visible: boolean;
  onReplayIntro: () => void;
}

export function TopBar({ visible, onReplayIntro }: TopBarProps) {
  const { theme, toggleTheme, locale, toggleLocale, content } = usePreferences();
  const { openApp } = useWindowManager();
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

  return (
    <header
      className={`os-topbar ${visible ? '' : 'is-hidden'}`}
      data-testid="os-topbar"
    >
      <div className="topbar-left">
        <button
          type="button"
          className="topbar-brand"
          onClick={() => openApp('about')}
        >
          <span className="topbar-brand-dot" aria-hidden="true" />
          <span>{content.profile.shortName}</span>
        </button>

        <button
          type="button"
          className="topbar-btn"
          onClick={() => openApp('contact')}
        >
          <Mail size={13} />
          <span>{content.ui.topBar.contact}</span>
        </button>

        <a
          className="topbar-btn"
          href={primaryCv}
          target="_blank"
          rel="noreferrer"
        >
          <FileText size={13} />
          <span>{content.ui.topBar.resume}</span>
        </a>

        <button
          type="button"
          className="topbar-btn topbar-hide-mobile"
          onClick={onReplayIntro}
        >
          <RotateCcw size={13} />
          <span>{content.ui.topBar.replay3d}</span>
        </button>
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="topbar-btn topbar-pill"
          onClick={toggleTheme}
          data-testid="theme-toggle"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Moon size={13} /> : <Sun size={13} />}
          <span>{theme === 'dark' ? content.ui.topBar.themeDark : content.ui.topBar.themeLight}</span>
        </button>

        <button
          type="button"
          className="topbar-btn topbar-pill"
          onClick={toggleLocale}
          data-testid="locale-toggle"
          aria-label="Toggle language"
        >
          <Globe size={13} />
          <span>{locale.toUpperCase()}</span>
        </button>

        <span className="topbar-clock topbar-hide-mobile">{clock}</span>
      </div>
    </header>
  );
}
