import { Award, ExternalLink } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';

export function CertificatesApp() {
  const { content } = usePreferences();
  const { certificates, ui } = content;

  return (
    <div className="stack-md">
      {certificates.map((cert) => (
        <article
          key={cert.id}
          className="surface-panel"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 14,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: 1, minWidth: 220 }}>
            <h3
              style={{
                margin: '0 0 4px',
                fontSize: 14.5,
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <Award size={15} />
              <span>{cert.title}</span>
            </h3>
            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
              {cert.issuer} — {cert.date}
              {cert.hours ? ` (${cert.hours})` : ''}
            </p>
          </div>

          <a
            href={encodeURI(cert.file)}
            target="_blank"
            rel="noreferrer"
            className="action-btn is-primary"
          >
            <ExternalLink size={13} />
            <span>{ui.labels.openPdf}</span>
          </a>
        </article>
      ))}
    </div>
  );
}
