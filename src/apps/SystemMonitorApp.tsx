import { CheckCircle2, ExternalLink } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';

const PLAYWRIGHT_REPORT_URL = 'https://meden2010.github.io/portafolio/';
const GITHUB_ACTIONS_URL = 'https://github.com/meden2010/portafolio/actions/workflows/e2e.yml';

export function SystemMonitorApp() {
  const { content, locale } = usePreferences();
  const { skills, ui } = content;

  const qaChecks =
    locale === 'es'
      ? [
          '6 viewports (360×800 → 1440×900, móvil horizontal 844×390)',
          'Chromium + WebKit (motor de Safari iOS)',
          '0 violaciones críticas o serias en axe-core (WCAG 2.1 AA)',
          '0 KB de assets 3D descargados en móvil y reduced-motion',
        ]
      : [
          '6 viewports (360×800 → 1440×900, mobile landscape 844×390)',
          'Chromium + WebKit (Safari iOS engine)',
          '0 critical or serious axe-core violations (WCAG 2.1 AA)',
          '0 KB of 3D assets downloaded on mobile and reduced-motion',
        ];

  return (
    <div className="stack-md">
      <div className="surface-panel" style={{ borderColor: 'var(--accent-border)' }}>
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
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 7 }}>
            <CheckCircle2 size={16} color="var(--status-dot)" aria-hidden="true" />
            <span>
              {locale === 'es'
                ? 'QA en Vivo — Suite Playwright de este Portafolio'
                : 'Live QA — Playwright Suite for this Portfolio'}
            </span>
          </h2>
          <span className="tag-chip is-accent">CI/CD · GitHub Actions</span>
        </div>

        <ul
          style={{
            margin: '0 0 12px',
            paddingLeft: 18,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            fontSize: 12.5,
            lineHeight: 1.5,
            color: 'var(--text-secondary)',
          }}
        >
          {qaChecks.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <a
            href={PLAYWRIGHT_REPORT_URL}
            target="_blank"
            rel="noreferrer"
            className="action-btn is-primary"
            data-testid="live-qa-report-link"
          >
            <ExternalLink size={14} aria-hidden="true" />
            <span>{locale === 'es' ? 'Ver reporte Playwright' : 'View Playwright report'}</span>
          </a>
          <a
            href={GITHUB_ACTIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="action-btn"
          >
            <ExternalLink size={14} aria-hidden="true" />
            <span>GitHub Actions</span>
          </a>
        </div>
      </div>

      <div>
        <h2 className="app-section-title">{ui.labels.technicalSkills}</h2>
        <div className="stack-md">
          <div className="surface-panel">
            <h3 style={{ margin: '0 0 10px', fontSize: 13.5 }}>{ui.labels.testingQa}</h3>
            <div className="tag-list">
              {skills.testingAndQa.map((s) => (
                <span key={s} className="tag-chip is-accent">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="surface-panel">
            <h3 style={{ margin: '0 0 10px', fontSize: 13.5 }}>{ui.labels.cicdMgmt}</h3>
            <div className="tag-list">
              {skills.ciCdAndManagement.map((s) => (
                <span key={s} className="tag-chip">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="surface-panel">
            <h3 style={{ margin: '0 0 10px', fontSize: 13.5 }}>{ui.labels.langsData}</h3>
            <div className="tag-list">
              {skills.languagesAndData.map((s) => (
                <span key={s} className="tag-chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="app-section-title">{ui.labels.softSkills}</h2>
        <div className="grid-2">
          {skills.softSkills.map((soft) => (
            <div key={soft.name} className="surface-panel">
              <h3 style={{ margin: '0 0 5px', fontSize: 13.5, fontWeight: 700 }}>{soft.name}</h3>
              <p
                style={{
                  margin: 0,
                  fontSize: 12.5,
                  lineHeight: 1.5,
                  color: 'var(--text-secondary)',
                }}
              >
                {soft.evidence}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
