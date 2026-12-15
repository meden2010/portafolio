import { usePreferences } from '../state/PreferencesContext';

export function SystemMonitorApp() {
  const { content } = usePreferences();
  const { skills, ui } = content;

  return (
    <div className="stack-md">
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
