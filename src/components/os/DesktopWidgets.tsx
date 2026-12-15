import { useState, type CSSProperties } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { usePreferences } from '../../state/PreferencesContext';

interface DesktopWidgetsProps {
  revealStage: 'writing' | 'settled';
  writeProgress: number; // 0 to 100
  chromeVisible: boolean;
}

export function DesktopWidgets({
  revealStage,
  writeProgress,
  chromeVisible,
}: DesktopWidgetsProps) {
  const { content } = usePreferences();
  const [overrides, setOverrides] = useState<Record<number, boolean>>({});

  const toggleTodo = (idx: number, currentDone: boolean) => {
    setOverrides((prev) => ({ ...prev, [idx]: !currentDone }));
  };

  const maskStyle = {
    '--write-progress': `${writeProgress}%`,
  } as CSSProperties;

  return (
    <>
      <aside
        className={`sticky-note ${chromeVisible ? '' : 'is-hidden'}`}
        aria-label={content.stickyNote.title}
        data-testid="sticky-note"
      >
        <h2>{content.stickyNote.title}</h2>
        <ul>
          {content.stickyNote.items.map((item, idx) => {
            const isDone = overrides[idx] ?? item.done;
            return (
              <li
                key={`${item.text}-${idx}`}
                className={isDone ? 'is-done' : ''}
                onClick={() => toggleTodo(idx, isDone)}
                style={{ cursor: 'pointer' }}
              >
                <span aria-hidden="true" style={{ marginTop: 1, flexShrink: 0 }}>
                  {isDone ? <CheckSquare size={13} /> : <Square size={13} />}
                </span>
                <span>{item.text}</span>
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
          <h1 className="desktop-hero-title">
            <span className="liquid-reveal-mask" style={maskStyle}>
              {content.heroTitle}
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
