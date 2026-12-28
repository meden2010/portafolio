import { ExternalLink, Mail, Wrench } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';
import { useWindowManager } from '../state/WindowManagerContext';

export function ServicesApp() {
  const { content, locale } = usePreferences();
  const { openApp } = useWindowManager();
  const { services, profile, ui } = content;

  return (
    <div className="stack-md">
      <div className="surface-panel" style={{ borderColor: 'var(--accent-border)' }}>
        <p style={{ margin: 0, fontSize: 13.5, fontWeight: 600 }}>{profile.availability}</p>
      </div>

      {services.map((svc) => (
        <article key={svc.id} className="surface-panel">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: 6,
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: 15,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <Wrench size={14} />
              <span>{svc.title}</span>
            </h3>
            <span className="tag-chip is-accent">{svc.deliverable}</span>
          </div>
          <p
            style={{
              margin: '0 0 12px',
              fontSize: 13.2,
              lineHeight: 1.55,
              color: 'var(--text-secondary)',
            }}
          >
            {svc.description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              className="action-btn"
              onClick={() => openApp('contact', { serviceTitle: svc.title })}
            >
              <Mail size={13} />
              <span>{ui.labels.requestService}</span>
            </button>
            {svc.exampleUrl && (
              <a
                href={svc.exampleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn"
              >
                <ExternalLink size={13} />
                <span>{svc.exampleLabel ?? (locale === 'es' ? 'Ver ejemplo real' : 'View real example')}</span>
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
