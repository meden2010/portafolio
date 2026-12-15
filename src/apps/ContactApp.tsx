import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';

export function ContactApp() {
  const { content } = usePreferences();
  const { profile, ui } = content;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="stack-md">
      <div className="surface-panel" style={{ borderColor: 'var(--accent-border)' }}>
        <p style={{ margin: '0 0 4px', fontSize: 14, fontWeight: 700 }}>{profile.availability}</p>
        <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
          {profile.location}
        </p>
      </div>

      <div className="surface-panel">
        <p style={{ margin: '0 0 8px', fontSize: 12, color: 'var(--text-muted)' }}>Email</p>
        <p
          style={{
            margin: '0 0 12px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          {profile.email}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button type="button" className="action-btn is-primary" onClick={handleCopy}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? ui.labels.copied : ui.labels.copyEmail}</span>
          </button>
          <a href={`mailto:${profile.email}`} className="action-btn">
            <Mail size={14} />
            <span>{ui.labels.sendEmail}</span>
          </a>
        </div>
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
