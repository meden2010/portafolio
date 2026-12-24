import { Building2 } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';

export function ExperienceApp() {
  const { content } = usePreferences();
  const { clients, experience, ui } = content;

  return (
    <div className="stack-md">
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
                  margin: item.evolutionNote ? '0 0 6px' : '0 0 10px',
                  fontSize: 13,
                  fontWeight: 500,
                  color: 'var(--text-secondary)',
                }}
              >
                {item.company} — {item.location}
              </p>
              {item.evolutionNote && (
                <p
                  style={{
                    margin: '0 0 10px',
                    fontSize: 12.2,
                    fontStyle: 'italic',
                    color: 'var(--accent)',
                  }}
                >
                  {item.evolutionNote}
                </p>
              )}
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

      <div>
        <h2 className="app-section-title">{ui.labels.clientsHeader}</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 12,
          }}
        >
          {clients.map((client) => {
            const accent = client.accentColor ?? 'var(--accent)';
            return (
              <div
                key={client.name}
                className="surface-panel"
                style={{
                  borderTop: `3px solid ${accent}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                {client.logo ? (
                  <div
                    style={{
                      height: 94,
                      borderRadius: 10,
                      background: '#ffffff',
                      padding: '6px 12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: `1px solid ${accent}44`,
                    }}
                  >
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      decoding="async"
                      style={{
                        maxHeight: '100%',
                        maxWidth: '100%',
                        objectFit: 'contain',
                        display: 'block',
                      }}
                    />
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Building2 size={15} color={accent} />
                    <strong style={{ fontSize: 14 }}>{client.name}</strong>
                  </div>
                )}

                <div>
                  <strong style={{ display: 'block', fontSize: 14, marginBottom: 3 }}>
                    {client.name}
                  </strong>
                  <p style={{ margin: '0 0 3px', fontSize: 12.5, color: 'var(--text-primary)' }}>
                    {client.project}
                  </p>
                  <p style={{ margin: 0, fontSize: 11.8, color: 'var(--text-muted)' }}>
                    {client.sector}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
