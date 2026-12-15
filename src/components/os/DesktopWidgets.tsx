import type { CSSProperties } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { usePreferences } from '../../state/PreferencesContext';
import { useWindowManager } from '../../state/WindowManagerContext';
import type { AppId } from '../../types/portfolio';

interface DesktopWidgetsProps {
  revealStage: 'writing' | 'settled';
  writeProgress: number; // 0 to 100
  chromeVisible: boolean;
}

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
}: DesktopWidgetsProps) {
  const { content, locale } = usePreferences();
  const { visitedApps, openApp } = useWindowManager();

  const completedCount = EXPLORE_SECTIONS.filter((id) => visitedApps.includes(id)).length;

  const maskStyle = {
    '--write-progress': `${writeProgress}%`,
  } as CSSProperties;

  return (
    <>
      <aside
        className={`sticky-note ${chromeVisible ? '' : 'is-hidden'}`}
        aria-label={locale === 'es' ? 'Secciones por explorar' : 'Portfolio checklist'}
        data-testid="sticky-note"
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 9,
          }}
        >
          <h2 style={{ margin: 0 }}>
            {locale === 'es' ? 'Explorar:' : 'Explore:'}
          </h2>
          <span
            data-testid="sticky-progress"
            style={{
              fontSize: 11,
              fontWeight: 700,
              padding: '1px 7px',
              borderRadius: 999,
              background: 'var(--accent-soft)',
              color: 'var(--accent)',
              border: '1px solid var(--accent-border)',
            }}
          >
            {completedCount}/{EXPLORE_SECTIONS.length}
          </span>
        </div>
        <ul>
          {EXPLORE_SECTIONS.map((appId) => {
            const visited = visitedApps.includes(appId);
            const label = content.ui.apps[appId].desktopLabel;
            return (
              <li
                key={appId}
                className={visited ? 'is-done' : ''}
                data-testid={`todo-${appId}`}
                onClick={() => openApp(appId)}
                style={{ cursor: 'pointer' }}
              >
                <span aria-hidden="true" style={{ marginTop: 1, flexShrink: 0 }}>
                  {visited ? <CheckSquare size={13} /> : <Square size={13} />}
                </span>
                <span>{label}</span>
              </li>
            );
          })}
        </ul>
      </aside>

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
            <span className="topbar-brand-dot" aria-hidden="true" />
            <span>
              {content.profile.name} — {content.profile.role}
            </span>
          </p>
        </div>
      </div>
    </>
  );
}
