import { ExternalLink } from 'lucide-react';
import { ExpandableImage } from './ImageLightbox';
import type { CaseStudyItem, Locale, PortfolioContent, ProjectItem } from '../../types/portfolio';

export function ProjectDetailView({
  project,
  labels,
  locale,
}: {
  project: ProjectItem;
  labels: PortfolioContent['ui']['labels'];
  locale: Locale;
}) {
  return (
    <div className="stack-md">
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
        {project.logo && (
          <img
            src={project.logo}
            alt={locale === 'es' ? `Logotipo de ${project.name}` : `${project.name} logo`}
            loading="lazy"
            decoding="async"
            style={{
              width: 58,
              height: 58,
              borderRadius: 12,
              objectFit: 'contain',
              border: '1px solid var(--border-subtle)',
              background: 'var(--media-frame-bg)',
              padding: 4,
              flexShrink: 0,
            }}
          />
        )}
        <div style={{ flex: 1, minWidth: 220 }}>
          <span className="tag-chip is-accent">{project.roleStatus ?? project.type}</span>
          <h2 style={{ margin: '8px 0 4px', fontSize: 23, fontWeight: 700 }}>{project.name}</h2>
        </div>
      </div>

      <p className="app-lead" style={{ margin: 0 }}>
        {project.summary}
      </p>

      {project.animation && (
        <div
          className="surface-panel"
          style={{ display: 'flex', justifyContent: 'center', padding: 14, background: '#0e1015' }}
        >
          <ExpandableImage
            src={project.animation}
            alt={locale === 'es' ? `Animación de ${project.name}` : `${project.name} animation`}
            darkSurface
            buttonStyle={{ display: 'flex', justifyContent: 'center' }}
            style={{ maxWidth: '100%', height: 112, display: 'block', margin: '0 auto' }}
          />
        </div>
      )}

      <div className="tag-list">
        {project.stack.map((tech) => (
          <span key={tech} className="tag-chip">
            {tech}
          </span>
        ))}
      </div>

      {project.problem && (
        <div className="surface-panel">
          <h3 style={{ margin: '0 0 6px', fontSize: 13.5 }}>{labels.problem}</h3>
          <p style={{ margin: 0, fontSize: 13.2, lineHeight: 1.55, color: 'var(--text-secondary)' }}>
            {project.problem}
          </p>
        </div>
      )}

      {project.solutionItems && project.solutionItems.length > 0 ? (
        <div className="surface-panel">
          <h3 style={{ margin: '0 0 6px', fontSize: 13.5 }}>{labels.solution}</h3>
          {project.solutionIntro && (
            <p
              style={{
                margin: '0 0 8px',
                fontSize: 13.2,
                lineHeight: 1.55,
                color: 'var(--text-secondary)',
              }}
            >
              {project.solutionIntro}
            </p>
          )}
          <ul
            style={{
              margin: 0,
              paddingLeft: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 7,
              fontSize: 13,
              lineHeight: 1.55,
              color: 'var(--text-secondary)',
            }}
          >
            {project.solutionItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      ) : (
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
          {project.highlights.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}

      {project.autonomy && (
        <section className="surface-panel" data-testid="autonomy-panel">
          <h3 style={{ margin: '0 0 6px', fontSize: 13.5 }}>{labels.autonomy}</h3>
          <p className="autonomy-intro">{project.autonomy.intro}</p>
          <div className="autonomy-grid">
            {project.autonomy.levels.map((level) => (
              <div
                key={level.title}
                className={`autonomy-level ${level.requiresConfirmation ? 'is-confirm' : ''}`}
              >
                <h4>{level.title}</h4>
                <ul>
                  {level.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {project.impactItems && project.impactItems.length > 0 && (
        <div className="surface-panel" style={{ borderColor: 'var(--accent-border)' }}>
          <h3 style={{ margin: '0 0 6px', fontSize: 13.5, color: 'var(--accent)' }}>
            {labels.impact}
          </h3>
          <ul
            style={{
              margin: 0,
              paddingLeft: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              fontSize: 13,
              lineHeight: 1.55,
              color: 'var(--text-primary)',
            }}
          >
            {project.impactItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {project.diagram ? (
        <div className="surface-panel" style={{ padding: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>
            {locale === 'es' ? 'Diagrama de flujo' : 'Workflow diagram'}
          </div>
          <ExpandableImage
            src={project.diagram}
            alt={
              project.diagramAlt ??
              (locale === 'es' ? `Diagrama de ${project.name}` : `${project.name} diagram`)
            }
            caption={locale === 'es' ? `${project.name} — Diagrama de flujo` : `${project.name} — Workflow diagram`}
            style={{ width: '100%', height: 'auto', borderRadius: 8, display: 'block' }}
          />
        </div>
      ) : (
        <div className="surface-panel">
          <code
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--accent)',
            }}
          >
            {project.architectureNote}
          </code>
        </div>
      )}

      {project.screenshots && project.screenshots.length > 0 && (
        <div>
          <h3 style={{ margin: '0 0 8px', fontSize: 13.5 }}>
            {locale === 'es' ? 'Capturas en acción' : 'Screenshots in action'}
          </h3>
          <div
            className={project.screenshots.length > 1 ? 'grid-2' : undefined}
            style={project.screenshots.length === 1 ? { display: 'grid', gridTemplateColumns: '1fr' } : undefined}
          >
            {project.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="surface-panel"
                style={{ margin: 0, padding: 8, display: 'flex', flexDirection: 'column', gap: 6 }}
              >
                <ExpandableImage
                  src={shot.src}
                  alt={shot.alt ?? shot.caption}
                  caption={shot.caption}
                  style={{
                    width: '100%',
                    maxWidth: shot.portrait ? 360 : undefined,
                    height: 'auto',
                    margin: '0 auto',
                    borderRadius: 6,
                    display: 'block',
                  }}
                />
                <figcaption style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      {(project.repo || project.exampleUrl) && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="action-btn is-primary">
              <ExternalLink size={14} />
              <span>{labels.viewRepo}</span>
            </a>
          )}
          {project.exampleUrl && (
            <a href={project.exampleUrl} target="_blank" rel="noreferrer" className="action-btn">
              <ExternalLink size={14} />
              <span>{project.exampleLabel ?? (locale === 'es' ? 'Ver ejemplo' : 'View example')}</span>
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function CaseStudyDetailView({
  caseStudy,
  labels,
  locale,
}: {
  caseStudy: CaseStudyItem;
  labels: PortfolioContent['ui']['labels'];
  locale: Locale;
}) {
  return (
    <div className="stack-md">
      <div>
        <span className="tag-chip is-accent">{caseStudy.metric}</span>
        <h2 style={{ margin: '10px 0 6px', fontSize: 20, fontWeight: 700 }}>{caseStudy.title}</h2>
        <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-muted)' }}>{caseStudy.context}</p>
      </div>

      {caseStudy.stack && caseStudy.stack.length > 0 && (
        <div className="tag-list">
          {caseStudy.stack.map((tech) => (
            <span key={tech} className="tag-chip">
              {tech}
            </span>
          ))}
        </div>
      )}

      <div className="surface-panel">
        <h3 style={{ margin: '0 0 6px', fontSize: 13.5 }}>{labels.problem}</h3>
        <p style={{ margin: 0, fontSize: 13.3, lineHeight: 1.55, color: 'var(--text-secondary)' }}>
          {caseStudy.problem}
        </p>
      </div>

      <div className="surface-panel">
        <h3 style={{ margin: '0 0 6px', fontSize: 13.5 }}>{labels.solution}</h3>
        <p
          style={{
            margin: caseStudy.solutionItems ? '0 0 8px' : 0,
            fontSize: 13.3,
            lineHeight: 1.55,
            color: 'var(--text-secondary)',
          }}
        >
          {caseStudy.solution}
        </p>
        {caseStudy.solutionItems && caseStudy.solutionItems.length > 0 && (
          <ul
            style={{
              margin: 0,
              paddingLeft: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 7,
              fontSize: 13,
              lineHeight: 1.55,
              color: 'var(--text-secondary)',
            }}
          >
            {caseStudy.solutionItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="surface-panel" style={{ borderColor: 'var(--accent-border)' }}>
        <h3 style={{ margin: '0 0 6px', fontSize: 13.5, color: 'var(--accent)' }}>
          {labels.impact}
        </h3>
        {caseStudy.impactItems && caseStudy.impactItems.length > 0 ? (
          <ul
            style={{
              margin: 0,
              paddingLeft: 18,
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
              fontSize: 13,
              lineHeight: 1.55,
              color: 'var(--text-primary)',
            }}
          >
            {caseStudy.impactItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        ) : (
          <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-primary)' }}>
            {caseStudy.impact}
          </p>
        )}
      </div>

      {caseStudy.diagram && (
        <div className="surface-panel" style={{ padding: 10 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>
            {locale === 'es' ? 'Diagrama de arquitectura' : 'Architecture diagram'}
          </div>
          <ExpandableImage
            src={caseStudy.diagram}
            alt={locale === 'es' ? `Diagrama de ${caseStudy.title}` : `${caseStudy.title} diagram`}
            caption={
              locale === 'es'
                ? `${caseStudy.title} — Diagrama de arquitectura`
                : `${caseStudy.title} — Architecture diagram`
            }
            style={{ width: '100%', height: 'auto', borderRadius: 8, display: 'block' }}
          />
        </div>
      )}
    </div>
  );
}
