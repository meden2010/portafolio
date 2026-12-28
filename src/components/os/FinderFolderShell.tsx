import { useState } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  Cpu,
  FileCode2,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Mail,
  ShieldCheck,
  User,
  Wrench,
} from 'lucide-react';
import { usePreferences } from '../../state/PreferencesContext';
import { useWindowManager, type FloatingFileKind } from '../../state/WindowManagerContext';
import type { AppId } from '../../types/portfolio';

export type FinderFolderId =
  | 'about'
  | 'projects'
  | 'skills'
  | 'certificates'
  | 'events';

interface FinderFileItem {
  id: string;
  name: string;
  meta: string;
  icon: 'doc' | 'code' | 'pdf' | 'app' | 'image' | 'protected';
  kind?: FloatingFileKind;
  refId?: string;
  href?: string;
  thumbnail?: string;
}

const SIDEBAR_FOLDERS: { id: FinderFolderId; icon: typeof User }[] = [
  { id: 'about', icon: User },
  { id: 'projects', icon: FolderOpen },
  { id: 'skills', icon: Cpu },
  { id: 'certificates', icon: Award },
  { id: 'events', icon: Calendar },
];

export function FinderFolderView({ initialFolder }: { initialFolder: FinderFolderId }) {
  const { content, locale } = usePreferences();
  const { openApp, markVisited, openFileWindow } = useWindowManager();
  const [activeFolder, setActiveFolder] = useState<FinderFolderId>(initialFolder);

  const switchFolder = (folder: FinderFolderId) => {
    setActiveFolder(folder);
    markVisited(folder);
  };

  const getFilesForFolder = (folder: FinderFolderId): FinderFileItem[] => {
    if (folder === 'about') {
      return [
        {
          id: 'file-about-md',
          name: locale === 'es' ? 'sobre_mi.md' : 'about_me.md',
          meta: content.profile.role,
          icon: 'doc',
          kind: 'about-md',
        },
        {
          id: 'file-about-photo',
          name: 'IMG_Saul.png',
          meta: locale === 'es' ? 'Foto de perfil' : 'Portrait photo',
          icon: 'image',
          kind: 'about-photo',
          thumbnail: content.profile.avatar,
        },
        ...(content.profile.secondaryPhoto
          ? [
              {
                id: 'file-about-photo-2',
                name: 'IMG_Saul_Plantel.jpg',
                meta: locale === 'es' ? 'Foto adicional' : 'Additional photo',
                icon: 'image' as const,
                kind: 'about-photo-2' as const,
                thumbnail: content.profile.secondaryPhoto,
              },
            ]
          : []),
        {
          id: 'cv-modern',
          name: locale === 'es' ? 'CV_Saul_Moderno.pdf' : 'Saul_Resume_Modern.pdf',
          meta: locale === 'es' ? 'PDF · 1 página' : 'PDF · 1 page',
          icon: 'pdf',
          href:
            locale === 'es'
              ? content.profile.cvFiles.modern_es
              : content.profile.cvFiles.modern_en,
        },
        {
          id: 'cv-ats',
          name: locale === 'es' ? 'CV_Saul_ATS.pdf' : 'Saul_Resume_ATS.pdf',
          meta: 'PDF · ATS Friendly',
          icon: 'pdf',
          href:
            locale === 'es' ? content.profile.cvFiles.ats_es : content.profile.cvFiles.ats_en,
        },
      ];
    }

    if (folder === 'projects') {
      return [
        ...content.projects.map((p) => ({
          id: p.id,
          name: `${p.name}.app`,
          meta: p.stack.slice(0, 2).join(' · '),
          icon: 'app' as const,
          kind: 'project' as const,
          refId: p.id,
        })),
        ...content.caseStudies.map((cs, idx) => ({
          id: cs.id,
          name: `CaseStudy_0${idx + 1}.md`,
          meta: cs.metric,
          icon: 'code' as const,
          kind: 'case-study' as const,
          refId: cs.id,
        })),
      ];
    }

    if (folder === 'skills') {
      return [
        {
          id: 'skills-monitor',
          name: locale === 'es' ? 'QA_y_Skills.sys' : 'QA_and_Skills.sys',
          meta: 'Playwright · CI/CD · Skills',
          icon: 'app',
          kind: 'skills',
        },
      ];
    }

    if (folder === 'certificates') {
      return content.certificates.map((cert) => ({
        id: cert.id,
        name: cert.title,
        meta: locale === 'es' ? `${cert.issuer} · Solo lectura` : `${cert.issuer} · View only`,
        icon: 'protected' as const,
        kind: 'cert-preview' as const,
        refId: cert.id,
        thumbnail: cert.file,
      }));
    }

    return content.events.map((ev) => ({
      id: ev.id,
      name: `${ev.title.slice(0, 26)}${ev.title.length > 26 ? '…' : ''}.md`,
      meta: `${ev.badge ? `${ev.badge} · ` : ''}${ev.date}`,
      icon: 'doc' as const,
      kind: 'event-item' as const,
      refId: ev.id,
      thumbnail: ev.images?.[0]?.src,
    }));
  };

  const files = getFilesForFolder(activeFolder);

  const renderFileIcon = (icon: FinderFileItem['icon']) => {
    switch (icon) {
      case 'pdf':
        return <FileText size={28} color="#dc2626" />;
      case 'code':
        return <FileCode2 size={28} color="var(--accent)" />;
      case 'image':
        return <ImageIcon size={28} color="var(--accent)" />;
      case 'protected':
        return <ShieldCheck size={28} color="var(--accent)" />;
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
          <div className="finder-group-title">{locale === 'es' ? 'Carpetas' : 'Folders'}</div>
          {SIDEBAR_FOLDERS.map(({ id, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`finder-nav-btn ${activeFolder === id ? 'is-active' : ''}`}
              aria-current={activeFolder === id ? 'true' : undefined}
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
          <button type="button" className="finder-nav-btn" onClick={() => openApp('experience')}>
            <Briefcase size={14} />
            <span>{content.ui.apps.experience.desktopLabel}</span>
          </button>
          <button type="button" className="finder-nav-btn" onClick={() => openApp('services')}>
            <Wrench size={14} />
            <span>{content.ui.apps.services.desktopLabel}</span>
          </button>
          <button type="button" className="finder-nav-btn" onClick={() => openApp('contact')}>
            <Mail size={14} />
            <span>{content.ui.apps.contact.desktopLabel}</span>
          </button>
        </div>
      </aside>

      <div className="finder-content">
        <div className="finder-breadcrumb">
          <strong style={{ fontSize: 13.5 }}>
            {content.ui.apps[activeFolder].desktopLabel}
          </strong>
          <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
            {files.length} {locale === 'es' ? 'elementos' : 'items'}
          </span>
        </div>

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
                {file.thumbnail ? (
                  <div
                    style={{
                      width: 68,
                      height: 48,
                      borderRadius: 6,
                      overflow: 'hidden',
                      border: '1px solid var(--border-subtle)',
                      background: '#111216',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={file.thumbnail}
                      alt=""
                      draggable={false}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        pointerEvents: 'none',
                      }}
                    />
                  </div>
                ) : (
                  renderFileIcon(file.icon)
                )}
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
                  if (!file.kind) return;
                  if (file.kind === 'skills') {
                    openApp('skills');
                    return;
                  }
                  openFileWindow({
                    id: file.id,
                    title: file.name,
                    kind: file.kind,
                    refId: file.refId,
                  });
                }}
              >
                {file.thumbnail ? (
                  <div
                    style={{
                      width: 68,
                      height: 48,
                      borderRadius: 6,
                      overflow: 'hidden',
                      border: '1px solid var(--border-subtle)',
                      background: '#111216',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      src={file.thumbnail}
                      alt=""
                      draggable={false}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        pointerEvents: 'none',
                      }}
                    />
                  </div>
                ) : (
                  renderFileIcon(file.icon)
                )}
                <span className="finder-file-name">{file.name}</span>
                <span className="finder-file-meta">{file.meta}</span>
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
