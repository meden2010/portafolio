import { useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, X } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';
import { useWindowManager } from '../state/WindowManagerContext';

export function ContactApp() {
  const { content, locale } = usePreferences();
  const { selectedServiceTitle, setSelectedServiceTitle } = useWindowManager();
  const { profile, ui } = content;
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const emailRef = useRef<HTMLParagraphElement | null>(null);

  const selectEmailText = () => {
    const node = emailRef.current;
    if (!node || typeof window === 'undefined') return;
    const range = document.createRange();
    range.selectNodeContents(node);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyFailed(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
      setCopyFailed(true);
      selectEmailText();
    }
  };

  const mailtoHref = selectedServiceTitle
    ? `mailto:${profile.email}?subject=${encodeURIComponent(
        locale === 'es'
          ? `Consulta de servicio: ${selectedServiceTitle}`
          : `Service inquiry: ${selectedServiceTitle}`
      )}`
    : `mailto:${profile.email}`;

  return (
    <div className="stack-md">
      <div className="surface-panel" style={{ borderColor: 'var(--accent-border)' }}>
        <p style={{ margin: '0 0 4px', fontSize: 14, fontWeight: 700 }}>{profile.availability}</p>
        <p style={{ margin: '0 0 2px', fontSize: 12.5, color: 'var(--text-secondary)' }}>
          {profile.location}
        </p>
        {profile.workMode && (
          <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>{profile.workMode}</p>
        )}
      </div>

      {selectedServiceTitle && (
        <div
          className="surface-panel"
          style={{
            borderColor: 'var(--accent-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <div style={{ fontSize: 12.8 }}>
            <span style={{ color: 'var(--text-muted)' }}>
              {locale === 'es' ? 'Servicio seleccionado: ' : 'Selected service: '}
            </span>
            <strong>{selectedServiceTitle}</strong>
          </div>
          <button
            type="button"
            className="action-btn"
            style={{ padding: '4px 8px' }}
            aria-label={
              locale === 'es' ? 'Quitar servicio seleccionado' : 'Clear selected service'
            }
            onClick={() => setSelectedServiceTitle(null)}
          >
            <X size={13} />
          </button>
        </div>
      )}

      <div className="surface-panel">
        <p style={{ margin: '0 0 8px', fontSize: 12, color: 'var(--text-muted)' }}>
          {locale === 'es' ? 'Correo electrónico' : 'Email'}
        </p>
        <p
          ref={emailRef}
          onClick={selectEmailText}
          style={{
            margin: '0 0 12px',
            fontFamily: 'var(--font-mono)',
            fontSize: 14,
            fontWeight: 600,
            userSelect: 'all',
            cursor: 'text',
          }}
        >
          {profile.email}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button type="button" className="action-btn is-primary" onClick={handleCopy}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? ui.labels.copied : ui.labels.copyEmail}</span>
          </button>
          <a href={mailtoHref} className="action-btn">
            <Mail size={14} />
            <span>{ui.labels.sendEmail}</span>
          </a>
        </div>
        {copied && (
          <span role="status" aria-live="polite" className="sr-only">
            {locale === 'es'
              ? 'Correo copiado al portapapeles.'
              : 'Email copied to clipboard.'}
          </span>
        )}
        {copyFailed && (
          <p
            role="status"
            style={{
              margin: '10px 0 0',
              fontSize: 12,
              color: 'var(--accent)',
            }}
          >
            {locale === 'es'
              ? 'No se pudo copiar automáticamente. El correo quedó seleccionado para copiarlo manualmente (Ctrl/Cmd+C).'
              : 'Could not copy automatically. The email is selected so you can copy it manually (Ctrl/Cmd+C).'}
          </p>
        )}
        <p style={{ margin: '10px 0 0', fontSize: 11.5, color: 'var(--text-muted)' }}>
          {locale === 'es'
            ? 'Nota: "Enviar correo" abre tu cliente predeterminado; si no tienes uno configurado, usa "Copiar correo".'
            : 'Note: "Send email" opens your default mail client; if none is configured, use "Copy email".'}
        </p>
      </div>

      <div className="grid-2">
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="surface-panel action-btn"
          style={{ justifyContent: 'space-between' }}
        >
          <span>LinkedIn — /in/saul-sosa-salazar</span>
          <ExternalLink size={14} />
        </a>

        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="surface-panel action-btn"
          style={{ justifyContent: 'space-between' }}
        >
          <span>GitHub — @{profile.handle}</span>
          <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}
