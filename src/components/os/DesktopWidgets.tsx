import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { CheckSquare, ChevronDown, Download, Mail, Square } from 'lucide-react';
import { usePreferences } from '../../state/PreferencesContext';
import { useWindowManager } from '../../state/WindowManagerContext';
import type { AppId } from '../../types/portfolio';
import { getSessionEggCode } from '../../utils/easterEgg';

interface DesktopWidgetsProps {
  revealStage: 'writing' | 'settled';
  writeProgress: number; // 0 to 100
  chromeVisible: boolean;
  onOpenCvModal: () => void;
}

const STICKY_AUTO_COLLAPSE_MS = 4500;

const EXPLORE_SECTIONS: AppId[] = [
  'about',
  'projects',
  'experience',
  'services',
  'skills',
  'certificates',
  'events',
  'terminal',
  'contact',
];

export function DesktopWidgets({
  revealStage,
  writeProgress,
  chromeVisible,
  onOpenCvModal,
}: DesktopWidgetsProps) {
  const { content, locale } = usePreferences();
  const { visitedApps, openApp } = useWindowManager();
  const [stickyExpanded, setStickyExpanded] = useState(true);
  const autoCollapseTimerRef = useRef<number | null>(null);
  const userTouchedStickyRef = useRef(false);

  const clearAutoCollapse = () => {
    if (autoCollapseTimerRef.current !== null) {
      window.clearTimeout(autoCollapseTimerRef.current);
      autoCollapseTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (!chromeVisible) {
      clearAutoCollapse();
      return;
    }
    if (userTouchedStickyRef.current) return;
    clearAutoCollapse();
    autoCollapseTimerRef.current = window.setTimeout(() => {
      if (!userTouchedStickyRef.current) {
        setStickyExpanded(false);
      }
      autoCollapseTimerRef.current = null;
    }, STICKY_AUTO_COLLAPSE_MS);

    return clearAutoCollapse;
  }, [chromeVisible]);

  const handleToggleSticky = () => {
    userTouchedStickyRef.current = true;
    clearAutoCollapse();
    setStickyExpanded((prev) => !prev);
  };

  const completedCount = EXPLORE_SECTIONS.filter((id) => visitedApps.includes(id)).length;
  const allExplored = completedCount === EXPLORE_SECTIONS.length;
  const exploreCode = getSessionEggCode('explore');
  const primaryCv =
    locale === 'es' ? content.profile.cvFiles.modern_es : content.profile.cvFiles.modern_en;

  const maskStyle = {
    '--write-progress': `${writeProgress}%`,
  } as CSSProperties;

  return (
    <>
      <div
        className={`desktop-hero ${revealStage === 'writing' ? 'is-liquid-glass' : ''}`}
        data-testid="desktop-hero"
      >
        <p className="desktop-hero-prefix">
          <span className="liquid-reveal-mask" style={maskStyle}>
            {content.heroPrefix}
          </span>
        </p>
        <div className="desktop-hero-title-wrap">
          <h1 className="desktop-hero-title" aria-label={content.heroTitle}>
            <span className="liquid-reveal-mask" style={maskStyle}>
              {Array.from(content.heroTitle).map((char, idx) => (
                <span
                  key={`${char}-${idx}`}
                  className="hero-letter"
                  data-testid={`hero-letter-${idx}`}
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </span>
          </h1>
        </div>
        <div>
          <p className={`desktop-hero-subtitle ${chromeVisible ? '' : 'is-hidden'}`}>
            <span className="hero-name-row">
              <span className="topbar-brand-dot" aria-hidden="true" />
              <strong>{content.profile.name}</strong>
            </span>
            <span className="hero-role-sep" aria-hidden="true"> — </span>
            <span className="hero-role-text">{content.profile.role}</span>
          </p>
        </div>

        <div className={`desktop-hero-actions ${chromeVisible ? '' : 'is-hidden'}`}>
          <div className="hero-cv-split">
            <a
              href={primaryCv}
              target="_blank"
              rel="noreferrer"
              className="action-btn is-primary hero-cv-main"
              data-testid="hero-cv-primary"
            >
              <Download size={14} aria-hidden="true" />
              <span>{locale === 'es' ? 'CV Moderno' : 'Modern CV'}</span>
            </a>
            <button
              type="button"
              className="action-btn is-primary hero-cv-more"
              onClick={onOpenCvModal}
              data-testid="hero-cv-more"
              aria-label={
                locale === 'es'
                  ? 'Otras versiones de CV (ATS y Moderno)'
                  : 'Other resume versions (ATS & Modern)'
              }
            >
              <span>{locale === 'es' ? 'Otras versiones' : 'Other versions'}</span>
              <ChevronDown size={14} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="action-btn hero-contact-btn"
            data-testid="hero-contact-btn"
            onClick={() => openApp('contact')}
          >
            <Mail size={14} aria-hidden="true" />
            <span>{content.ui.topBar.contact}</span>
          </button>
        </div>

        {allExplored && (
          <div className="mobile-explore-egg" data-testid="egg-clue-explore-mobile">
            <span>frag 3/3:</span> <code>{exploreCode}</code>
          </div>
        )}
      </div>

      <aside
        className={`sticky-note ${chromeVisible ? '' : 'is-hidden'} ${
          stickyExpanded ? 'is-expanded' : 'is-collapsed'
        }`}
        aria-label={locale === 'es' ? 'Secciones por explorar' : 'Portfolio checklist'}
        data-testid="sticky-note"
        onMouseEnter={() => {
          if (!userTouchedStickyRef.current && stickyExpanded) {
            clearAutoCollapse();
          }
        }}
        onFocus={() => {
          if (!userTouchedStickyRef.current && stickyExpanded) {
            clearAutoCollapse();
          }
        }}
      >
        <button
          type="button"
          className="sticky-note-toggle"
          aria-expanded={stickyExpanded}
          aria-controls="sticky-note-panel"
          data-testid="sticky-note-toggle"
          onClick={handleToggleSticky}
        >
          <span className="sticky-note-heading">
            {locale === 'es' ? 'Explorar' : 'Explore'}
          </span>
          <span className="sticky-note-meta">
            <span
              data-testid="sticky-progress"
              style={{
                fontSize: 12,
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: 999,
                background: 'var(--window-bg)',
                color: 'var(--text-primary)',
                border: '1px solid var(--accent-border)',
              }}
            >
              {completedCount}/{EXPLORE_SECTIONS.length}
            </span>
            <ChevronDown size={14} className="sticky-note-chevron" aria-hidden="true" />
          </span>
        </button>

        <div
          id="sticky-note-panel"
          className="sticky-note-panel"
          aria-hidden={!stickyExpanded}
        >
          <div className="sticky-note-panel-inner">
            <ul>
              {EXPLORE_SECTIONS.map((appId) => {
                const visited = visitedApps.includes(appId);
                const label = content.ui.apps[appId].desktopLabel;
                return (
                  <li key={appId} className={visited ? 'is-done' : ''}>
                    <button
                      type="button"
                      className="sticky-note-btn"
                      data-testid={`todo-${appId}`}
                      tabIndex={stickyExpanded ? 0 : -1}
                      onClick={() => openApp(appId, { locale })}
                    >
                      <span aria-hidden="true" style={{ marginTop: 1, flexShrink: 0 }}>
                        {visited ? <CheckSquare size={13} /> : <Square size={13} />}
                      </span>
                      <span>{label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {allExplored && (
              <div className="sticky-note-egg" data-testid="egg-clue-explore">
                <span>frag 3/3:</span>{' '}
                <code>{exploreCode}</code>
                <small>
                  {locale === 'es'
                    ? 'Usa "unlock" en Terminal'
                    : 'Run "unlock" in Terminal'}
                </small>
              </div>
            )}
            <div
              style={{
                marginTop: 10,
                paddingTop: 8,
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 6,
                fontSize: 10.5,
                color: 'var(--sticky-muted)',
              }}
            >
              <span className="kbd-hint">⌘K</span>
              <span>{locale === 'es' ? 'buscar' : 'quick open'}</span>
              <span className="kbd-hint">Esc</span>
              <span>{locale === 'es' ? 'cerrar' : 'close'}</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
