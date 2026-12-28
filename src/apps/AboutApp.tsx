import { Download, GraduationCap, Languages, MapPin } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';
import { getSessionEggCode } from '../utils/easterEgg';

export function AboutApp() {
  const { content, locale } = usePreferences();
  const { profile, ui } = content;
  const aboutCode = getSessionEggCode('about');

  const cvOptions = [
    {
      label: 'CV Moderno (ES)',
      href: profile.cvFiles.modern_es,
      recommended: locale === 'es',
    },
    {
      label: 'CV ATS (ES)',
      href: profile.cvFiles.ats_es,
      recommended: false,
    },
    {
      label: 'Modern Resume (EN)',
      href: profile.cvFiles.modern_en,
      recommended: locale === 'en',
    },
    {
      label: 'ATS Resume (EN)',
      href: profile.cvFiles.ats_en,
      recommended: false,
    },
  ];

  return (
    <div className="stack-md">
      <div style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
        <img
          src={profile.avatar}
          alt={profile.name}
          width={82}
          height={82}
          decoding="async"
          style={{
            width: 82,
            height: 82,
            borderRadius: '50%',
            objectFit: 'cover',
            border: '2px solid var(--accent-border)',
          }}
        />
        <div>
          <h2 style={{ margin: '0 0 4px', fontSize: 21, fontWeight: 700 }}>{profile.name}</h2>
          <p style={{ margin: '0 0 6px', fontSize: 13.5, fontWeight: 600, color: 'var(--accent)' }}>
            {profile.role}
          </p>
          <p
            style={{
              margin: 0,
              fontSize: 12.5,
              color: 'var(--text-secondary)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            <MapPin size={13} />
            <span>{profile.location}</span>
          </p>
        </div>
      </div>

      {profile.tagline && (
        <div className="surface-panel">
          <p style={{ margin: 0, fontSize: 14.5, fontWeight: 600, fontStyle: 'italic' }}>
            “{profile.tagline}”
          </p>
        </div>
      )}

      <div>
        {profile.aboutParagraphs.map((paragraph, i) => (
          <p key={i} className="app-lead">
            {paragraph}
          </p>
        ))}
      </div>

      {profile.secondaryPhoto && (
        <div
          className="surface-panel"
          style={{ padding: 10, display: 'flex', justifyContent: 'center' }}
        >
          <img
            src={profile.secondaryPhoto}
            alt={profile.name}
            loading="lazy"
            decoding="async"
            style={{
              width: '100%',
              maxHeight: 280,
              objectFit: 'cover',
              borderRadius: 8,
              display: 'block',
            }}
          />
        </div>
      )}

      <div className="grid-2">
        <div className="surface-panel">
          <h3
            style={{
              margin: '0 0 8px',
              fontSize: 13.5,
              display: 'flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            <GraduationCap size={15} />
            <span>{ui.labels.education}</span>
          </h3>
          <p style={{ margin: '0 0 3px', fontSize: 13, fontWeight: 600 }}>
            {profile.education.degree}
          </p>
          <p style={{ margin: '0 0 3px', fontSize: 12.5, color: 'var(--text-secondary)' }}>
            {profile.education.institution}
          </p>
          <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>
            {profile.education.period}
          </p>
        </div>

        <div className="surface-panel">
          <h3
            style={{
              margin: '0 0 8px',
              fontSize: 13.5,
              display: 'flex',
              alignItems: 'center',
              gap: 7,
            }}
          >
            <Languages size={15} />
            <span>{ui.labels.languages}</span>
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {profile.languages.map((lang) => (
              <div key={lang.name} style={{ fontSize: 12.5 }}>
                <strong>{lang.name}:</strong>{' '}
                <span style={{ color: 'var(--text-secondary)' }}>{lang.level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h3 className="app-section-title">{ui.labels.downloadCv}</h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {cvOptions.map((cv) => (
            <a
              key={cv.href}
              href={cv.href}
              target="_blank"
              rel="noreferrer"
              className={`action-btn ${cv.recommended ? 'is-primary' : ''}`}
            >
              <Download size={14} />
              <span>{cv.label}</span>
            </a>
          ))}
        </div>
      </div>

      <p style={{ margin: '6px 0 0', fontSize: 11.5, color: 'var(--text-muted)' }}>
        <strong>{ui.labels.credits}:</strong> {profile.modelCredit}
        <span className="egg-clue-inline egg-clue-about" data-testid="egg-clue-about">
          {' · '}frag 2/3: {aboutCode}
        </span>
      </p>
    </div>
  );
}
