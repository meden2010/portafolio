import { useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { AboutApp } from '../../apps/AboutApp';
import { CertificatesApp } from '../../apps/CertificatesApp';
import { EventsApp } from '../../apps/EventsApp';
import { ExperienceApp } from '../../apps/ExperienceApp';
import { ServicesApp } from '../../apps/ServicesApp';
import { SystemMonitorApp } from '../../apps/SystemMonitorApp';
import { usePreferences } from '../../state/PreferencesContext';
import {
  useWindowManager,
  type FloatingFileWindow as FloatingFileData,
} from '../../state/WindowManagerContext';

export function FloatingFileWindowView({ file }: { file: FloatingFileData }) {
  const { content, locale } = usePreferences();
  const {
    closeFileWindow,
    focusFileWindow,
    moveFileWindow,
    resizeFileWindow,
    toggleExpandFileWindow,
  } = useWindowManager();

  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(
    null
  );
  const resizeRef = useRef<{
    startX: number;
    startY: number;
    origW: number;
    origH: number;
  } | null>(null);

  const onHeaderDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    focusFileWindow(file.id);
    if (window.innerWidth < 768) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: file.position.x,
      origY: file.position.y,
    };
  };

  const onHeaderMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    moveFileWindow(file.id, {
      x: Math.max(8, Math.min(window.innerWidth - 180, dragRef.current.origX + dx)),
      y: Math.max(38, Math.min(window.innerHeight - 120, dragRef.current.origY + dy)),
    });
  };

  const onResizeDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (window.innerWidth < 768) return;
    e.stopPropagation();
    focusFileWindow(file.id);
    e.currentTarget.setPointerCapture(e.pointerId);
    resizeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origW: file.size.width,
      origH: file.size.height,
    };
  };

  const onResizeMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!resizeRef.current) return;
    const dx = e.clientX - resizeRef.current.startX;
    const dy = e.clientY - resizeRef.current.startY;
    resizeFileWindow(file.id, {
      width: Math.max(260, Math.min(window.innerWidth - file.position.x - 10, resizeRef.current.origW + dx)),
      height: Math.max(220, Math.min(window.innerHeight - file.position.y - 84, resizeRef.current.origH + dy)),
    });
  };

  const renderContent = () => {
    if (file.kind === 'about-md') return <AboutApp />;
    if (file.kind === 'about-photo') {
      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <img
            src={content.profile.avatar}
            alt={content.profile.name}
            draggable={false}
            style={{
              width: '100%',
              borderRadius: 10,
              objectFit: 'cover',
              aspectRatio: '1 / 1',
              border: '1px solid var(--border-subtle)',
            }}
          />
          <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>
            {content.profile.name} — {content.profile.location}
          </span>
        </div>
      );
    }
    if (file.kind === 'experience') return <ExperienceApp />;
    if (file.kind === 'services') return <ServicesApp />;
    if (file.kind === 'skills') return <SystemMonitorApp />;
    if (file.kind === 'cert-list') return <CertificatesApp />;
    if (file.kind === 'events') return <EventsApp />;

    if (file.kind === 'project') {
      const p = content.projects.find((item) => item.id === file.refId);
      if (!p) return null;
      return (
        <div className="stack-md">
          <div>
            <span className="tag-chip is-accent">{p.type}</span>
            <h2 style={{ margin: '10px 0 6px', fontSize: 23, fontWeight: 700 }}>{p.name}</h2>
            <p className="app-lead">{p.summary}</p>
          </div>
          <div className="tag-list">
            {p.stack.map((tech) => (
              <span key={tech} className="tag-chip">
                {tech}
              </span>
            ))}
          </div>
          <div className="surface-panel">
            <code style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: 'var(--accent)' }}>
              {p.architectureNote}
            </code>
          </div>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-secondary)' }}>
            {p.highlights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <div>
            <a href={p.repo} target="_blank" rel="noreferrer" className="action-btn is-primary">
              <ExternalLink size={14} />
              <span>{content.ui.labels.viewRepo}</span>
            </a>
          </div>
        </div>
      );
    }

    if (file.kind === 'case-study') {
      const cs = content.caseStudies.find((item) => item.id === file.refId);
      if (!cs) return null;
      return (
        <div className="stack-md">
          <div>
            <span className="tag-chip is-accent">{cs.metric}</span>
            <h2 style={{ margin: '10px 0 6px', fontSize: 20, fontWeight: 700 }}>{cs.title}</h2>
            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-muted)' }}>{cs.context}</p>
          </div>
          <div className="surface-panel">
            <h3 style={{ margin: '0 0 6px', fontSize: 13.5 }}>{content.ui.labels.problem}</h3>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-secondary)' }}>
              {cs.problem}
            </p>
          </div>
          <div className="surface-panel">
            <h3 style={{ margin: '0 0 6px', fontSize: 13.5 }}>{content.ui.labels.solution}</h3>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-secondary)' }}>
              {cs.solution}
            </p>
          </div>
          <div className="surface-panel" style={{ borderColor: 'var(--accent-border)' }}>
            <h3 style={{ margin: '0 0 6px', fontSize: 13.5, color: 'var(--accent)' }}>
              {content.ui.labels.impact}
            </h3>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-primary)' }}>
              {cs.impact}
            </p>
          </div>
        </div>
      );
    }

    if (file.kind === 'cert-preview') {
      const cert = content.certificates.find((c) => c.id === file.refId);
      if (!cert) return null;
      return (
        <div
          className="stack-md"
          onContextMenu={(e) => e.preventDefault()}
          style={{ userSelect: 'none' }}
          data-testid={`protected-cert-${cert.id}`}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap',
              fontSize: 12.5,
              color: 'var(--text-secondary)',
            }}
          >
            <span>
              <strong>{cert.issuer}</strong> — {cert.date}
              {cert.hours ? ` (${cert.hours})` : ''}
            </span>
            <span
              className="tag-chip is-accent"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <ShieldCheck size={12} />
              <span>{locale === 'es' ? 'Solo lectura' : 'View only'}</span>
            </span>
          </div>

          <div
            style={{
              position: 'relative',
              borderRadius: 10,
              overflow: 'hidden',
              border: '1px solid var(--border-subtle)',
              background: '#ffffff',
            }}
          >
            <img
              src={cert.file}
              alt={cert.title}
              draggable={false}
              style={{
                display: 'block',
                width: '100%',
                height: 'auto',
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            />
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <section
      role="dialog"
      aria-label={file.title}
      data-testid={`file-window-${file.id}`}
      className="os-window"
      style={{
        left: file.position.x,
        top: file.position.y,
        width: file.size.width,
        height: file.size.height,
        zIndex: file.zIndex,
      }}
      onPointerDown={() => focusFileWindow(file.id)}
    >
      <div
        className="window-titlebar"
        onPointerDown={onHeaderDown}
        onPointerMove={onHeaderMove}
        onPointerUp={() => {
          dragRef.current = null;
        }}
        onDoubleClick={() => toggleExpandFileWindow(file.id)}
      >
        <div className="traffic-lights">
          <button
            type="button"
            className="traffic-btn traffic-close"
            aria-label={`Close ${file.title}`}
            data-testid={`close-file-${file.id}`}
            onClick={() => closeFileWindow(file.id)}
          />
          <button
            type="button"
            className="traffic-btn traffic-minimize"
            aria-label={`Minimize ${file.title}`}
            onClick={() => closeFileWindow(file.id)}
          />
          <button
            type="button"
            className="traffic-btn traffic-maximize"
            aria-label={`Expand ${file.title}`}
            onClick={() => toggleExpandFileWindow(file.id)}
          />
        </div>
        <span className="window-title">{file.title}</span>
        <span style={{ width: 52 }} aria-hidden="true" />
      </div>

      <div className="window-body">{renderContent()}</div>

      <div
        className="window-resize-se"
        onPointerDown={onResizeDown}
        onPointerMove={onResizeMove}
        onPointerUp={() => {
          resizeRef.current = null;
        }}
      />
    </section>
  );
}
