import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { Calendar, ChevronLeft, ChevronRight, ExternalLink, MapPin, ShieldCheck, X } from 'lucide-react';
import { AboutApp } from '../../apps/AboutApp';
import { CertificatesApp } from '../../apps/CertificatesApp';
import { EventsApp } from '../../apps/EventsApp';
import { ExperienceApp } from '../../apps/ExperienceApp';
import { ServicesApp } from '../../apps/ServicesApp';
import { SystemMonitorApp } from '../../apps/SystemMonitorApp';
import { ExpandableImage } from './ImageLightbox';
import { CaseStudyDetailView, ProjectDetailView } from './ProjectDetailContent';
import { usePreferences } from '../../state/PreferencesContext';
import {
  useWindowManager,
  type FloatingFileWindow as FloatingFileData,
} from '../../state/WindowManagerContext';
import { isMobileViewport, useIsMobileViewport } from '../../utils/viewport';

export function FloatingFileWindowView({ file }: { file: FloatingFileData }) {
  const { content, locale } = usePreferences();
  const isMobile = useIsMobileViewport();
  const {
    closeFileWindow,
    focusFileWindow,
    moveFileWindow,
    resizeFileWindow,
    toggleExpandFileWindow,
    updateFileWindowRef,
    topmostFileId,
  } = useWindowManager();

  const certs = content.certificates;
  const certIdx =
    file.kind === 'cert-preview' ? certs.findIndex((c) => c.id === file.refId) : -1;

  const navigateCert = useCallback(
    (delta: number) => {
      if (certIdx < 0 || certs.length <= 1) return;
      const next = certs[(certIdx + delta + certs.length) % certs.length];
      updateFileWindowRef(file.id, next.id, next.title);
    },
    [certIdx, certs, file.id, updateFileWindowRef]
  );

  useEffect(() => {
    if (file.kind !== 'cert-preview' || topmostFileId !== file.id) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateCert(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        navigateCert(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [file.kind, file.id, topmostFileId, navigateCert]);

  const dialogRef = useRef<HTMLElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (document.activeElement instanceof HTMLElement) {
      prevFocusRef.current = document.activeElement;
    }
    if (dialogRef.current && !dialogRef.current.contains(document.activeElement)) {
      dialogRef.current.focus({ preventScroll: true });
    }
    return () => {
      const target = prevFocusRef.current;
      prevFocusRef.current = null;
      if (target && target.isConnected) {
        target.focus({ preventScroll: true });
      }
    };
  }, []);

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
    if (isMobileViewport()) return;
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
    if (isMobileViewport()) return;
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
    if (file.kind === 'about-photo' || file.kind === 'about-photo-2') {
      const src =
        file.kind === 'about-photo-2' && content.profile.secondaryPhoto
          ? content.profile.secondaryPhoto
          : content.profile.avatar;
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
            src={src}
            alt={content.profile.name}
            draggable={false}
            style={{
              width: '100%',
              borderRadius: 10,
              objectFit: 'cover',
              aspectRatio: file.kind === 'about-photo-2' ? '4 / 3' : '1 / 1',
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
      return <ProjectDetailView project={p} labels={content.ui.labels} locale={locale} />;
    }

    if (file.kind === 'case-study') {
      const cs = content.caseStudies.find((item) => item.id === file.refId);
      if (!cs) return null;
      return <CaseStudyDetailView caseStudy={cs} labels={content.ui.labels} locale={locale} />;
    }

    if (file.kind === 'event-item') {
      const ev = content.events.find((item) => item.id === file.refId);
      if (!ev) return null;
      return (
        <div className="stack-md">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {ev.badge && <span className="tag-chip is-accent">{ev.badge}</span>}
              {ev.role && (
                <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {ev.role}
                </span>
              )}
            </div>
            <span className="tag-chip">{ev.date}</span>
          </div>

          <div>
            <h2
              style={{
                margin: '0 0 8px',
                fontSize: 21,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Calendar size={18} />
              <span>{ev.title}</span>
            </h2>
            <p
              style={{
                margin: 0,
                fontSize: 13,
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <MapPin size={14} />
              <span>
                {ev.organizer} — {ev.location}
              </span>
            </p>
          </div>

          <div className="surface-panel">
            <p
              style={{
                margin: 0,
                fontSize: 13.8,
                lineHeight: 1.65,
                color: 'var(--text-secondary)',
              }}
            >
              {ev.summary}
            </p>
          </div>

          {ev.stack && ev.stack.length > 0 && (
            <div className="tag-list">
              {ev.stack.map((tech) => (
                <span key={tech} className="tag-chip">
                  {tech}
                </span>
              ))}
            </div>
          )}

          {ev.images && ev.images.length > 0 && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns:
                  ev.images.length > 1 ? 'repeat(auto-fit, minmax(320px, 1fr))' : '1fr',
                gap: 14,
              }}
            >
              {ev.images.map((img) => (
                <div
                  key={img.src}
                  className="surface-panel"
                  style={{
                    padding: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ExpandableImage
                    src={img.src}
                    alt={img.alt}
                    caption={img.alt}
                    style={{
                      width: '100%',
                      maxHeight: 520,
                      objectFit: 'contain',
                      borderRadius: 8,
                      display: 'block',
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {ev.link && (
            <div>
              <a href={ev.link} target="_blank" rel="noreferrer" className="action-btn is-primary">
                <ExternalLink size={14} />
                <span>{ev.linkLabel ?? 'LinkedIn'}</span>
              </a>
            </div>
          )}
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
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                type="button"
                className="action-btn"
                style={{ padding: '4px 8px' }}
                aria-label={locale === 'es' ? 'Certificado anterior' : 'Previous certificate'}
                onClick={() => navigateCert(-1)}
              >
                <ChevronLeft size={14} />
              </button>
              <span style={{ fontSize: 11.5, color: 'var(--text-muted)', minWidth: 34, textAlign: 'center' }}>
                {certIdx + 1} / {certs.length}
              </span>
              <button
                type="button"
                className="action-btn"
                style={{ padding: '4px 8px' }}
                aria-label={locale === 'es' ? 'Siguiente certificado' : 'Next certificate'}
                onClick={() => navigateCert(1)}
              >
                <ChevronRight size={14} />
              </button>
              <span
                className="tag-chip is-accent"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <ShieldCheck size={12} />
                <span>{locale === 'es' ? 'Solo lectura' : 'View only'}</span>
              </span>
            </div>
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
            <button
              type="button"
              onClick={() => navigateCert(-1)}
              aria-label={locale === 'es' ? 'Certificado anterior' : 'Previous certificate'}
              style={{
                position: 'absolute',
                left: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.22)',
                background: 'rgba(15, 17, 23, 0.72)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backdropFilter: 'blur(6px)',
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => navigateCert(1)}
              aria-label={locale === 'es' ? 'Siguiente certificado' : 'Next certificate'}
              style={{
                position: 'absolute',
                right: 10,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.22)',
                background: 'rgba(15, 17, 23, 0.72)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backdropFilter: 'blur(6px)',
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      );
    }

    return null;
  };

  const resolveDisplayTitle = (): string => {
    switch (file.kind) {
      case 'about-md':
        return locale === 'en' ? 'about_me.md' : 'sobre_mi.md';
      case 'skills':
        return locale === 'en' ? 'QA_and_Skills.sys' : 'QA_y_Skills.sys';
      case 'project': {
        const proj = content.projects.find((p) => p.id === file.refId);
        return proj ? `${proj.name}.app` : file.title;
      }
      case 'case-study': {
        const idx = content.caseStudies.findIndex((cs) => cs.id === file.refId);
        return idx >= 0 ? `CaseStudy_0${idx + 1}.md` : file.title;
      }
      case 'cert-preview': {
        const cert = content.certificates.find((c) => c.id === file.refId);
        return cert ? cert.title : file.title;
      }
      case 'event-item': {
        const ev = content.events.find((e) => e.id === file.refId);
        return ev ? `${ev.title.slice(0, 26)}${ev.title.length > 26 ? '…' : ''}.md` : file.title;
      }
      default:
        return file.title;
    }
  };

  const displayTitle = resolveDisplayTitle();
  const closeLabel = locale === 'es' ? `Cerrar ${displayTitle}` : `Close ${displayTitle}`;
  const expandLabel = locale === 'es' ? `Expandir ${displayTitle}` : `Expand ${displayTitle}`;

  return (
    <section
      ref={dialogRef}
      role="dialog"
      tabIndex={-1}
      aria-label={displayTitle}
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
        onPointerCancel={() => {
          dragRef.current = null;
        }}
        onLostPointerCapture={() => {
          dragRef.current = null;
        }}
        onDoubleClick={() => {
          if (!isMobileViewport()) toggleExpandFileWindow(file.id);
        }}
      >
        <div className="traffic-lights" aria-hidden={isMobile ? 'true' : undefined}>
          <button
            type="button"
            className="traffic-btn traffic-close"
            aria-label={closeLabel}
            tabIndex={isMobile ? -1 : 0}
            data-testid={`close-file-${file.id}`}
            onClick={() => closeFileWindow(file.id)}
          />
          <button
            type="button"
            className="traffic-btn traffic-minimize is-disabled"
            aria-disabled="true"
            tabIndex={-1}
            aria-label={
              locale === 'es'
                ? 'Minimizar no disponible en vista de archivo'
                : 'Minimize unavailable for file preview'
            }
            onClick={(e) => e.preventDefault()}
          />
          <button
            type="button"
            className="traffic-btn traffic-maximize"
            aria-label={expandLabel}
            tabIndex={isMobile ? -1 : 0}
            onClick={() => toggleExpandFileWindow(file.id)}
          />
        </div>
        <span className="window-title">{displayTitle}</span>
        <div className="window-titlebar-end">
          <button
            type="button"
            className="mobile-sheet-close"
            aria-label={closeLabel}
            data-testid={`mobile-close-file-${file.id}`}
            onClick={() => closeFileWindow(file.id)}
          >
            <X size={16} aria-hidden="true" />
            <span>{locale === 'es' ? 'Cerrar' : 'Close'}</span>
          </button>
        </div>
      </div>

      <div className="window-body">{renderContent()}</div>

      <div
        className="window-resize-se"
        onPointerDown={onResizeDown}
        onPointerMove={onResizeMove}
        onPointerUp={() => {
          resizeRef.current = null;
        }}
        onPointerCancel={() => {
          resizeRef.current = null;
        }}
        onLostPointerCapture={() => {
          resizeRef.current = null;
        }}
      />
    </section>
  );
}
