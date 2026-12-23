import { FileCode2, FolderOpen } from 'lucide-react';
import { CaseStudyDetailView, ProjectDetailView } from '../components/os/ProjectDetailContent';
import { usePreferences } from '../state/PreferencesContext';
import { useWindowManager } from '../state/WindowManagerContext';

export function ProjectsApp() {
  const { content, locale } = usePreferences();
  const { selectedProjectId, setSelectedProjectId } = useWindowManager();
  const { projects, caseStudies, ui } = content;

  const activeProject = projects.find((p) => p.id === selectedProjectId);
  const activeCaseStudy =
    caseStudies.find((c) => c.id === selectedProjectId) ?? (!activeProject ? caseStudies[0] : undefined);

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
          <ProjectDetailView project={activeProject} labels={ui.labels} locale={locale} />
        )}
        {activeCaseStudy && (
          <CaseStudyDetailView caseStudy={activeCaseStudy} labels={ui.labels} locale={locale} />
        )}
      </div>
    </div>
  );
}
