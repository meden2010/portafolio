import { ExternalLink, FileCode2, FolderOpen } from 'lucide-react';
import { usePreferences } from '../state/PreferencesContext';
import { useWindowManager } from '../state/WindowManagerContext';

export function ProjectsApp() {
  const { content } = usePreferences();
  const { selectedProjectId, setSelectedProjectId } = useWindowManager();
  const { projects, caseStudies, ui } = content;

  const activeProject = projects.find((p) => p.id === selectedProjectId);
  const activeCaseStudy = caseStudies.find((c) => c.id === selectedProjectId) ?? (!activeProject ? caseStudies[0] : undefined);

  return (
    <div className="finder-layout" data-testid="finder-projects">
      <aside className="finder-sidebar">
        <div>
          <div className="finder-group-title">{ui.labels.openSource}</div>
          {projects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              className={`finder-nav-btn ${selectedProjectId === proj.id ? 'is-active' : ''}`}
              data-testid={`finder-item-${proj.id}`}
              onClick={() => setSelectedProjectId(proj.id)}
            >
              <FolderOpen size={14} />
              <span>{proj.name}</span>
            </button>
          ))}
        </div>

        <div>
          <div className="finder-group-title">{ui.labels.caseStudies}</div>
          {caseStudies.map((cs, index) => (
            <button
              key={cs.id}
              type="button"
              className={`finder-nav-btn ${selectedProjectId === cs.id ? 'is-active' : ''}`}
              data-testid={`finder-item-${cs.id}`}
              onClick={() => setSelectedProjectId(cs.id)}
            >
              <FileCode2 size={14} />
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {index + 1}. {cs.title}
              </span>
            </button>
          ))}
        </div>
      </aside>

      <div className="finder-content">
        {activeProject && (
          <div className="stack-md">
            <div>
              <span className="tag-chip is-accent">{activeProject.type}</span>
              <h2 style={{ margin: '10px 0 6px', fontSize: 23, fontWeight: 700 }}>
                {activeProject.name}
              </h2>
              <p className="app-lead">{activeProject.summary}</p>
            </div>

            <div className="tag-list">
              {activeProject.stack.map((tech) => (
                <span key={tech} className="tag-chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="surface-panel">
              <code
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  color: 'var(--accent)',
                }}
              >
                {activeProject.architectureNote}
              </code>
            </div>

            <ul
              style={{
                margin: 0,
                paddingLeft: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                fontSize: 13.5,
                lineHeight: 1.55,
                color: 'var(--text-secondary)',
              }}
            >
              {activeProject.highlights.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <div>
              <a
                href={activeProject.repo}
                target="_blank"
                rel="noreferrer"
                className="action-btn is-primary"
              >
                <ExternalLink size={14} />
                <span>{ui.labels.viewRepo}</span>
              </a>
            </div>
          </div>
        )}

        {activeCaseStudy && (
          <div className="stack-md">
            <div>
              <span className="tag-chip is-accent">{activeCaseStudy.metric}</span>
              <h2 style={{ margin: '10px 0 6px', fontSize: 20, fontWeight: 700 }}>
                {activeCaseStudy.title}
              </h2>
              <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-muted)' }}>
                {activeCaseStudy.context}
              </p>
            </div>

            <div className="surface-panel">
              <h3 style={{ margin: '0 0 6px', fontSize: 13.5 }}>{ui.labels.problem}</h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                {activeCaseStudy.problem}
              </p>
            </div>

            <div className="surface-panel">
              <h3 style={{ margin: '0 0 6px', fontSize: 13.5 }}>{ui.labels.solution}</h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                {activeCaseStudy.solution}
              </p>
            </div>

            <div className="surface-panel" style={{ borderColor: 'var(--accent-border)' }}>
              <h3 style={{ margin: '0 0 6px', fontSize: 13.5, color: 'var(--accent)' }}>
                {ui.labels.impact}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-primary)' }}>
                {activeCaseStudy.impact}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
