import {
  Award,
  Briefcase,
  Calendar,
  Cpu,
  FileText,
  FolderKanban,
  Home,
  Mail,
  TerminalSquare,
  Trash2,
  User,
  Wrench,
} from 'lucide-react';
import { usePreferences } from '../../state/PreferencesContext';
import { useWindowManager } from '../../state/WindowManagerContext';
import type { AppId } from '../../types/portfolio';
import { useIsMobileViewport } from '../../utils/viewport';

interface DockProps {
  visible: boolean;
  onOpenCvModal: () => void;
}

const MAIN_DOCK_APPS: { id: AppId; icon: typeof User }[] = [
  { id: 'about', icon: User },
  { id: 'projects', icon: FolderKanban },
  { id: 'experience', icon: Briefcase },
  { id: 'services', icon: Wrench },
  { id: 'skills', icon: Cpu },
  { id: 'certificates', icon: Award },
  { id: 'events', icon: Calendar },
  { id: 'terminal', icon: TerminalSquare },
  { id: 'contact', icon: Mail },
];

export function Dock({ visible, onOpenCvModal }: DockProps) {
  const { content, locale } = usePreferences();
  const { windows, openApp, focusApp, closeAllWindows, openCount, activeApp } = useWindowManager();
  const isMobile = useIsMobileViewport();

  const handleDockClick = (id: AppId) => {
    const win = windows[id];
    if (win.isOpen && win.isMinimized) {
      focusApp(id);
    } else {
      openApp(id, { locale });
    }
  };

  if (isMobile) {
    const mobileTabs = [
      {
        id: 'home',
        label: locale === 'es' ? 'Inicio' : 'Home',
        icon: Home,
        active: openCount === 0,
        onClick: () => closeAllWindows(),
      },
      {
        id: 'projects',
        label: locale === 'es' ? 'Proyectos' : 'Projects',
        icon: FolderKanban,
        active: activeApp === 'projects' && openCount > 0,
        onClick: () => openApp('projects'),
      },
      {
        id: 'experience',
        label: locale === 'es' ? 'Exp.' : 'Exp.',
        icon: Briefcase,
        active: activeApp === 'experience' && openCount > 0,
        onClick: () => openApp('experience'),
      },
      {
        id: 'cv',
        label: locale === 'es' ? 'CVs' : 'Resumes',
        icon: FileText,
        active: false,
        onClick: onOpenCvModal,
      },
      {
        id: 'contact',
        label: locale === 'es' ? 'Contacto' : 'Contact',
        icon: Mail,
        active: activeApp === 'contact' && openCount > 0,
        onClick: () => openApp('contact'),
      },
    ];

    return (
      <nav
        className={`mobile-tabbar ${visible ? '' : 'is-hidden'}`}
        aria-label={locale === 'es' ? 'Navegación principal' : 'Primary navigation'}
        data-testid="mobile-tabbar"
      >
        {mobileTabs.map(({ id, label, icon: Icon, active, onClick }) => (
          <button
            key={id}
            type="button"
            className={`mobile-tabbar-item ${active ? 'is-active' : ''}`}
            data-testid={`mobile-tab-${id}`}
            aria-current={active ? 'page' : undefined}
            onClick={onClick}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    );
  }

  return (
    <nav
      className={`os-dock-wrapper ${visible ? '' : 'is-hidden'}`}
      aria-label={locale === 'es' ? 'Barra de aplicaciones' : 'Application dock'}
      data-testid="os-dock"
    >
      <div className="os-dock">
        {MAIN_DOCK_APPS.map(({ id, icon: Icon }) => {
          const isOpen = windows[id].isOpen;
          const label = content.ui.apps[id].desktopLabel;
          return (
            <button
              key={id}
              type="button"
              className="dock-item"
              data-tooltip={label}
              aria-label={label}
              data-testid={`dock-${id}`}
              onClick={() => handleDockClick(id)}
            >
              <Icon size={19} aria-hidden="true" />
              {isOpen && <span className="dock-item-dot" aria-hidden="true" />}
            </button>
          );
        })}

        <div className="dock-divider" aria-hidden="true" />

        <button
          type="button"
          className="dock-item"
          data-tooltip={content.ui.apps.trash.desktopLabel}
          aria-label={content.ui.apps.trash.desktopLabel}
          data-testid="dock-trash"
          onClick={() => handleDockClick('trash')}
        >
          <Trash2 size={18} aria-hidden="true" />
          {windows.trash.isOpen && <span className="dock-item-dot" aria-hidden="true" />}
        </button>
      </div>
    </nav>
  );
}
