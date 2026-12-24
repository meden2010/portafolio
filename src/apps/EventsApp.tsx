import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { ExpandableImage } from '../components/os/ImageLightbox';
import { usePreferences } from '../state/PreferencesContext';

export function EventsApp() {
  const { content } = usePreferences();
  const { events } = content;

  return (
    <div className="stack-md">
      {events.map((ev) => (
        <article key={ev.id} className="surface-panel">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: 8,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {ev.badge && <span className="tag-chip is-accent">{ev.badge}</span>}
              {ev.role && (
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {ev.role}
                </span>
              )}
            </div>
            <span className="tag-chip">{ev.date}</span>
          </div>

          <h3
            style={{
              margin: '0 0 6px',
              fontSize: 15.5,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            <Calendar size={15} />
            <span>{ev.title}</span>
          </h3>

          <p
            style={{
              margin: '0 0 10px',
              fontSize: 12.5,
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <MapPin size={13} />
            <span>
              {ev.organizer} — {ev.location}
            </span>
          </p>

          <p
            style={{
              margin: '0 0 12px',
              fontSize: 13.3,
              lineHeight: 1.55,
              color: 'var(--text-secondary)',
            }}
          >
            {ev.summary}
          </p>

          {ev.stack && ev.stack.length > 0 && (
            <div className="tag-list" style={{ marginBottom: 12 }}>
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
                gridTemplateColumns: ev.images.length > 1 ? 'repeat(auto-fit, minmax(210px, 1fr))' : '1fr',
                gap: 10,
                marginBottom: ev.link ? 12 : 0,
              }}
            >
              {ev.images.map((img) => (
                <ExpandableImage
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  caption={img.alt}
                  style={{
                    width: '100%',
                    maxHeight: 260,
                    objectFit: 'cover',
                    borderRadius: 8,
                    border: '1px solid var(--border-subtle)',
                    display: 'block',
                  }}
                />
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
        </article>
      ))}
    </div>
  );
}
