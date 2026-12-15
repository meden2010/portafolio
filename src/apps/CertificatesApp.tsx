import { Award, ShieldCheck } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';
import { useWindowManager } from '../state/WindowManagerContext';

export function CertificatesApp() {
  const { content, locale } = usePreferences();
  const { openFileWindow } = useWindowManager();
  const { certificates, ui } = content;

  return (
    <div className="stack-md">
      <div
        className="surface-panel"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          fontSize: 12.5,
          color: 'var(--text-secondary)',
        }}
      >
        <ShieldCheck size={15} color="var(--accent)" />
        <span>
          {locale === 'es'
            ? 'Vista protegida de solo lectura (descargas deshabilitadas).'
            : 'Protected view-only mode (downloads disabled).'}
        </span>
      </div>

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

          <button
            type="button"
            className="action-btn is-primary"
            onClick={() =>
              openFileWindow({
                id: `cert-${cert.id}`,
                title: `${cert.title}.view`,
                kind: 'cert-preview',
                refId: cert.id,
              })
            }
          >
            <ShieldCheck size={13} />
            <span>{ui.labels.openPdf}</span>
          </button>
        </article>
      ))}
    </div>
  );
}
