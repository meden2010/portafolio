import { Calendar, MapPin } from 'lucide-react';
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
              alignItems: 'baseline',
              flexWrap: 'wrap',
              gap: 6,
              marginBottom: 6,
            }}
          >
            <h3
              style={{
                margin: 0,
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
            <span className="tag-chip is-accent">{ev.date}</span>
          </div>

          <p
            style={{
              margin: '0 0 8px',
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

          <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-secondary)' }}>
            {ev.summary}
          </p>
        </article>
      ))}
    </div>
  );
}
