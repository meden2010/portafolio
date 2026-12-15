import {
  Award,
  Briefcase,
  Calendar,
  Cpu,
  FolderKanban,
  Mail,
  TerminalSquare,
  Trash2,
  User,
  Wrench,
} from 'lucide-react';
import { usePreferences } from '../../state/PreferencesContext';
import { useWindowManager } from '../../state/WindowManagerContext';
import type { AppId } from '../../types/portfolio';

interface DockProps {
  visible: boolean;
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

export function Dock({ visible }: DockProps) {
  const { content } = usePreferences();
  const { windows, openApp, focusApp } = useWindowManager();

  const handleDockClick = (id: AppId) => {
    const win = windows[id];
    if (win.isOpen && win.isMinimized) {
      focusApp(id);
    } else {
      openApp(id);
    }
  };

  return (
    <nav
      className={`os-dock-wrapper ${visible ? '' : 'is-hidden'}`}
      aria-label="Dock"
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
              title={label}
              aria-label={label}
              data-testid={`dock-${id}`}
              onClick={() => handleDockClick(id)}
            >
              <Icon size={19} />
              {isOpen && <span className="dock-item-dot" aria-hidden="true" />}
            </button>
          );
        })}

        <div className="dock-divider" aria-hidden="true" />

        <button
          type="button"
          className="dock-item"
          title={content.ui.apps.trash.desktopLabel}
          aria-label={content.ui.apps.trash.desktopLabel}
          data-testid="dock-trash"
          onClick={() => handleDockClick('trash')}
        >
          <Trash2 size={18} />
          {windows.trash.isOpen && <span className="dock-item-dot" aria-hidden="true" />}
        </button>
      </div>
    </nav>
  );
}
