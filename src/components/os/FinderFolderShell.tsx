import { useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  Award,
  Briefcase,
  Calendar,
  Cpu,
  ExternalLink,
  FileCode2,
  FileText,
  FolderOpen,
  Mail,
  User,
  Wrench,
} from 'lucide-react';
import { AboutApp } from '../../apps/AboutApp';
import { CertificatesApp } from '../../apps/CertificatesApp';
import { EventsApp } from '../../apps/EventsApp';
import { ExperienceApp } from '../../apps/ExperienceApp';
import { ServicesApp } from '../../apps/ServicesApp';
import { SystemMonitorApp } from '../../apps/SystemMonitorApp';
import { usePreferences } from '../../state/PreferencesContext';
import { useWindowManager } from '../../state/WindowManagerContext';
import type { AppId } from '../../types/portfolio';

export type FinderFolderId =
  | 'about'
  | 'projects'
  | 'experience'
  | 'services'
  | 'skills'
  | 'certificates'
  | 'events';

interface FinderFileItem {
  id: string;
  name: string;
  meta: string;
  kind: 'doc' | 'code' | 'pdf' | 'app';
  href?: string;
  renderDetail?: () => ReactNode;
}

const SIDEBAR_FOLDERS: { id: FinderFolderId; icon: typeof User }[] = [
  { id: 'about', icon: User },
  { id: 'projects', icon: FolderOpen },
  { id: 'experience', icon: Briefcase },
  { id: 'services', icon: Wrench },
  { id: 'skills', icon: Cpu },
  { id: 'certificates', icon: Award },
  { id: 'events', icon: Calendar },
];

interface FinderFolderViewProps {
  initialFolder: FinderFolderId;
  initialFileId?: string | null;
}

export function FinderFolderView({ initialFolder, initialFileId = null }: FinderFolderViewProps) {
  const { content, locale } = usePreferences();
  const { openApp, markVisited, selectedProjectId, setSelectedProjectId } = useWindowManager();

  const [activeFolder, setActiveFolder] = useState<FinderFolderId>(initialFolder);
  const [openFileId, setOpenFileId] = useState<string | null>(initialFileId);

  const switchFolder = (folder: FinderFolderId) => {
    setActiveFolder(folder);
    setOpenFileId(null);
    markVisited(folder);
  };

  // Build clickable Finder files for the active folder
  const getFilesForFolder = (folder: FinderFolderId): FinderFileItem[] => {
    if (folder === 'about') {
      return [
        {
          id: 'aboutme-txt',
          name: locale === 'es' ? 'sobre_mi.md' : 'aboutme.md',
          meta: content.profile.role,
          kind: 'doc',
          renderDetail: () => <AboutApp />,
        },
        {
          id: 'cv-modern',
          name: locale === 'es' ? 'CV_Saul_Moderno.pdf' : 'Saul_Resume_Modern.pdf',
          meta: 'PDF · 1 page',
          kind: 'pdf',
          href:
            locale === 'es'
              ? content.profile.cvFiles.modern_es
              : content.profile.cvFiles.modern_en,
        },
        {
          id: 'cv-ats',
          name: locale === 'es' ? 'CV_Saul_ATS.pdf' : 'Saul_Resume_ATS.pdf',
          meta: 'PDF · ATS Friendly',
          kind: 'pdf',
          href:
            locale === 'es' ? content.profile.cvFiles.ats_es : content.profile.cvFiles.ats_en,
        },
      ];
    }

    if (folder === 'projects') {
      const projFiles: FinderFileItem[] = content.projects.map((p) => ({
        id: p.id,
        name: `${p.name}.app`,
        meta: p.stack.slice(0, 2).join(' · '),
        kind: 'app',
        renderDetail: () => (
          <div className="stack-md">
            <div>
              <span className="tag-chip is-accent">{p.type}</span>
              <h2 style={{ margin: '10px 0 6px', fontSize: 23, fontWeight: 700 }}>{p.name}</h2>
              <p className="app-lead">{p.summary}</p>
            </div>
            <div className="tag-list">
              {p.stack.map((tech) => (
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
                {p.architectureNote}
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
              {p.highlights.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <div>
              <a href={p.repo} target="_blank" rel="noreferrer" className="action-btn is-primary">
                <ExternalLink size={14} />
                <span>{content.ui.labels.viewRepo}</span>
              </a>
            </div>
          </div>
        ),
      }));

      const csFiles: FinderFileItem[] = content.caseStudies.map((cs, idx) => ({
        id: cs.id,
        name: `CaseStudy_0${idx + 1}.md`,
        meta: cs.metric,
        kind: 'code',
        renderDetail: () => (
          <div className="stack-md">
            <div>
              <span className="tag-chip is-accent">{cs.metric}</span>
              <h2 style={{ margin: '10px 0 6px', fontSize: 20, fontWeight: 700 }}>{cs.title}</h2>
              <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-muted)' }}>{cs.context}</p>
            </div>
            <div className="surface-panel">
              <h3 style={{ margin: '0 0 6px', fontSize: 13.5 }}>{content.ui.labels.problem}</h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                {cs.problem}
              </p>
            </div>
            <div className="surface-panel">
              <h3 style={{ margin: '0 0 6px', fontSize: 13.5 }}>{content.ui.labels.solution}</h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                {cs.solution}
              </p>
            </div>
            <div className="surface-panel" style={{ borderColor: 'var(--accent-border)' }}>
              <h3 style={{ margin: '0 0 6px', fontSize: 13.5, color: 'var(--accent)' }}>
                {content.ui.labels.impact}
              </h3>
              <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-primary)' }}>
                {cs.impact}
              </p>
            </div>
          </div>
        ),
      }));

      return [...projFiles, ...csFiles];
    }

    if (folder === 'experience') {
      return [
        {
          id: 'career-log',
          name: 'Career_Timeline.log',
          meta: 'Racing Cargo · GTIM (OXXO)',
          kind: 'doc',
          renderDetail: () => <ExperienceApp />,
        },
        ...content.clients.map((c) => ({
          id: `client-${c.name.toLowerCase().replace(/\s+/g, '-')}`,
          name: `${c.name}.md`,
          meta: c.project,
          kind: 'doc' as const,
          renderDetail: () => <ExperienceApp />,
        })),
      ];
    }

    if (folder === 'services') {
      return [
        {
          id: 'all-services',
          name: locale === 'es' ? 'Paquetes_Freelance.cfg' : 'Freelance_Packages.cfg',
          meta: `${content.services.length} ${locale === 'es' ? 'servicios' : 'services'}`,
          kind: 'code',
          renderDetail: () => <ServicesApp />,
        },
      ];
    }

    if (folder === 'skills') {
      return [
        {
          id: 'skills-monitor',
          name: locale === 'es' ? 'Monitor_Habilidades.sys' : 'Skills_Monitor.sys',
          meta: 'QA · CI/CD · Soft Skills (7)',
          kind: 'app',
          renderDetail: () => <SystemMonitorApp />,
        },
      ];
    }

    if (folder === 'certificates') {
      return [
        {
          id: 'certs-all',
          name: locale === 'es' ? 'Lista_Certificados.md' : 'Certificates_List.md',
          meta: `${content.certificates.length} PDFs`,
          kind: 'doc',
          renderDetail: () => <CertificatesApp />,
        },
        ...content.certificates.map((cert) => ({
          id: cert.id,
          name: `${cert.title.slice(0, 26)}${cert.title.length > 26 ? '…' : ''}.pdf`,
          meta: `${cert.issuer} · ${cert.date}`,
          kind: 'pdf' as const,
          href: encodeURI(cert.file),
        })),
      ];
    }

    return [
      {
        id: 'events-all',
        name: locale === 'es' ? 'Eventos_y_Jornadas.md' : 'Events_Log.md',
        meta: content.events[0]?.date ?? '2026',
        kind: 'doc',
        renderDetail: () => <EventsApp />,
      },
    ];
  };

  const files = getFilesForFolder(activeFolder);

  // Respect Terminal `open guardian` / `open grimoir` deep selection when in projects
  const effectiveOpenId =
    openFileId ??
    (activeFolder === 'projects' && selectedProjectId && initialFolder === 'projects' && initialFileId
      ? selectedProjectId
      : null);

  const activeFile = files.find((f) => f.id === effectiveOpenId) ?? null;

  const renderFileIcon = (kind: FinderFileItem['kind']) => {
    switch (kind) {
      case 'pdf':
        return <FileText size={28} color="#dc2626" />;
      case 'code':
        return <FileCode2 size={28} color="var(--accent)" />;
      case 'app':
        return <FolderOpen size={28} color="var(--accent)" />;
      default:
        return <FileText size={28} color="var(--accent)" />;
    }
  };

  return (
    <div className="finder-layout" data-testid={`finder-${activeFolder}`}>
      <aside className="finder-sidebar">
        <div>
          <div className="finder-group-title">
            {locale === 'es' ? 'Carpetas' : 'Folders'}
          </div>
          {SIDEBAR_FOLDERS.map(({ id, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`finder-nav-btn ${activeFolder === id ? 'is-active' : ''}`}
              data-testid={`finder-nav-${id}`}
              onClick={() => switchFolder(id)}
            >
              <Icon size={14} />
              <span>{content.ui.apps[id as AppId].desktopLabel}</span>
            </button>
          ))}
        </div>

        <div>
          <div className="finder-group-title">
            {locale === 'es' ? 'Accesos rápidos' : 'Shortcuts'}
          </div>
          <button
            type="button"
            className="finder-nav-btn"
            onClick={() => openApp('contact')}
          >
            <Mail size={14} />
            <span>{content.ui.apps.contact.desktopLabel}</span>
          </button>
        </div>
      </aside>

      <div className="finder-content">
        <div className="finder-breadcrumb">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {activeFile && (
              <button
                type="button"
                className="action-btn"
                data-testid="finder-back-btn"
                onClick={() => setOpenFileId(null)}
              >
                <ArrowLeft size={13} />
                <span>{locale === 'es' ? 'Archivos' : 'Files'}</span>
              </button>
            )}
            <strong style={{ fontSize: 14 }}>
              {content.ui.apps[activeFolder].desktopLabel}
              {activeFile ? ` / ${activeFile.name}` : ''}
            </strong>
          </div>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            {files.length} {locale === 'es' ? 'elementos' : 'items'}
          </span>
        </div>

        {activeFile && activeFile.renderDetail ? (
          activeFile.renderDetail()
        ) : (
          <div className="finder-file-grid" data-testid="finder-file-grid">
            {files.map((file) =>
              file.href ? (
                <a
                  key={file.id}
                  href={file.href}
                  target="_blank"
                  rel="noreferrer"
                  className="finder-file-card"
                  data-testid={`finder-file-${file.id}`}
                >
                  {renderFileIcon(file.kind)}
                  <span className="finder-file-name">{file.name}</span>
                  <span className="finder-file-meta">{file.meta}</span>
                </a>
              ) : (
                <button
                  key={file.id}
                  type="button"
                  className="finder-file-card"
                  data-testid={`finder-file-${file.id}`}
                  onClick={() => {
                    if (activeFolder === 'projects') {
                      setSelectedProjectId(file.id);
                    }
                    setOpenFileId(file.id);
                  }}
                >
                  {renderFileIcon(file.kind)}
                  <span className="finder-file-name">{file.name}</span>
                  <span className="finder-file-meta">{file.meta}</span>
                </button>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
