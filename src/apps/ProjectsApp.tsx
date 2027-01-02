import { FileCode2, FolderOpen } from 'lucide-react';
import { CaseStudyDetailView, ProjectDetailView } from '../components/os/ProjectDetailContent';
import { usePreferences } from '../state/PreferencesContext';
import { useWindowManager } from '../state/WindowManagerContext';

export function ProjectsApp() {
  const { content, locale } = usePreferences();
  const { selectedProjectId, setSelectedProjectId } = useWindowManager();
  const { projects, caseStudies, ui } = content;

  const activeCaseStudy = caseStudies.find((c) => c.id === selectedProjectId);
  const activeProject =
    projects.find((p) => p.id === selectedProjectId) ?? (!activeCaseStudy ? projects[0] : undefined);
  const activeId = activeProject?.id ?? activeCaseStudy?.id;
  const projectGroups = [
    { category: 'open-source', label: ui.labels.openSource },
    { category: 'personal', label: ui.labels.personalProject },
  ].map((group) => ({
    ...group,
    items: projects.filter((p) => p.category === group.category),
  }));

  return (
    <div className="finder-layout" data-testid="finder-projects">
      <aside className="finder-sidebar">
        {projectGroups.map((group) => (
          <div key={group.category}>
            <div className="finder-group-title">{group.label}</div>
            {group.items.map((proj) => {
              const isActive = activeId === proj.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  className={`finder-nav-btn ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                  data-testid={`finder-item-${proj.id}`}
                  onClick={() => setSelectedProjectId(proj.id)}
                >
                  <FolderOpen size={14} aria-hidden="true" />
                  <span>{proj.name}</span>
                </button>
              );
            })}
          </div>
        ))}

        <div>
          <div className="finder-group-title">{ui.labels.caseStudies}</div>
          {caseStudies.map((cs, index) => {
            const isActive = activeId === cs.id;
            return (
              <button
                key={cs.id}
                type="button"
                className={`finder-nav-btn ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                data-testid={`finder-item-${cs.id}`}
                onClick={() => setSelectedProjectId(cs.id)}
              >
                <FileCode2 size={14} aria-hidden="true" />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {index + 1}. {cs.title}
                </span>
              </button>
            );
          })}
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
