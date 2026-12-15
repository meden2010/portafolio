import { Building2 } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';

export function ExperienceApp() {
  const { content } = usePreferences();
  const { clients, experience, ui } = content;

  return (
    <div className="stack-md">
      <div>
        <h2 className="app-section-title">{ui.labels.clientsHeader}</h2>
        <div className="grid-2">
          {clients.map((client) => (
            <div key={client.name} className="surface-panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <Building2 size={15} />
                <strong style={{ fontSize: 14 }}>{client.name}</strong>
              </div>
              <p style={{ margin: '0 0 3px', fontSize: 13, color: 'var(--text-primary)' }}>
                {client.project}
              </p>
              <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>
                {client.sector} — {client.period}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="app-section-title">{ui.labels.experienceHeader}</h2>
        <div className="stack-md">
          {experience.map((item) => (
            <article key={`${item.company}-${item.role}`} className="surface-panel">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  flexWrap: 'wrap',
                  gap: 6,
                  marginBottom: 4,
                }}
              >
                <h3 style={{ margin: 0, fontSize: 15.5, fontWeight: 700 }}>{item.role}</h3>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)' }}>
                  {item.period}
                </span>
              </div>
              <p
                style={{
                  margin: '0 0 10px',
                  fontSize: 13,
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                }}
              >
                {item.company} — {item.location}
              </p>
              <ul
                style={{
                  margin: 0,
                  paddingLeft: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 7,
                  fontSize: 13,
                  lineHeight: 1.55,
                  color: 'var(--text-secondary)',
                }}
              >
                {item.highlights.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
