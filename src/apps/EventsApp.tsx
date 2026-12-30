import { useState } from 'react';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { ExpandableImage } from '../components/os/ImageLightbox';
import { usePreferences } from '../state/PreferencesContext';

export function EventsApp() {
  const { content, locale } = usePreferences();
  const { events } = content;
  const [selectedId, setSelectedId] = useState<string>(() => events[0]?.id ?? '');

  const activeEvent = events.find((ev) => ev.id === selectedId) ?? events[0];

  if (!activeEvent) {
    return null;
  }

  return (
    <div className="finder-layout" data-testid="finder-events">
      <aside className="finder-sidebar">
        <div>
          <div className="finder-group-title">
            {locale === 'es' ? 'Eventos y Charlas' : 'Events & Talks'}
          </div>
          {events.map((ev) => {
            const isActive = activeEvent.id === ev.id;
            return (
              <button
                key={ev.id}
                type="button"
                className={`finder-nav-btn finder-event-nav-btn ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                data-testid={`finder-event-${ev.id}`}
                onClick={() => setSelectedId(ev.id)}
              >
                <Calendar size={14} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
                <span className="finder-event-nav-text">
                  <span className="finder-event-nav-title">{ev.title}</span>
                  <span className="finder-event-nav-meta">
                    {ev.badge ? `${ev.badge} · ` : ''}
                    {ev.date}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="finder-content">
        <article className="stack-md" data-testid={`event-detail-${activeEvent.id}`}>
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
              {activeEvent.badge && <span className="tag-chip is-accent">{activeEvent.badge}</span>}
              {activeEvent.role && (
                <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {activeEvent.role}
                </span>
              )}
            </div>
            <span className="tag-chip">{activeEvent.date}</span>
          </div>

          <div>
            <h2
              style={{
                margin: '0 0 8px',
                fontSize: 21,
                fontWeight: 700,
                lineHeight: 1.3,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 9,
              }}
            >
              <Calendar size={19} aria-hidden="true" style={{ flexShrink: 0, marginTop: 4 }} />
              <span>{activeEvent.title}</span>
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
              <MapPin size={14} aria-hidden="true" />
              <span>
                {activeEvent.organizer} — {activeEvent.location}
              </span>
            </p>
          </div>

          <div className="surface-panel">
            <p
              style={{
                margin: 0,
                fontSize: 14,
                lineHeight: 1.65,
                color: 'var(--text-secondary)',
              }}
            >
              {activeEvent.summary}
            </p>
          </div>

          {activeEvent.stack && activeEvent.stack.length > 0 && (
            <div className="tag-list">
              {activeEvent.stack.map((tech) => (
                <span key={tech} className="tag-chip">
                  {tech}
                </span>
              ))}
            </div>
          )}

          {activeEvent.images && activeEvent.images.length > 0 && (
            <div
              className={`event-gallery-grid ${
                activeEvent.images.length === 1 ? 'is-single' : ''
              }`}
            >
              {activeEvent.images.map((img) => (
                <div key={img.src} className="surface-panel event-gallery-card">
                  <ExpandableImage
                    src={img.src}
                    alt={img.alt}
                    caption={img.alt}
                    style={{
                      width: '100%',
                      maxHeight: activeEvent.images!.length === 1 ? 460 : 380,
                      objectFit: 'contain',
                      borderRadius: 8,
                      display: 'block',
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {activeEvent.link && (
            <div>
              <a
                href={activeEvent.link}
                target="_blank"
                rel="noreferrer"
                className="action-btn is-primary"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>{activeEvent.linkLabel ?? 'LinkedIn'}</span>
              </a>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
