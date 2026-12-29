import { useEffect, useRef, useState } from 'react';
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

const DOCK_AUTO_HIDE_MS = 4500;
const DOCK_LEAVE_HIDE_MS = 500;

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
  const [dockRevealed, setDockRevealed] = useState(true);
  const hideTimerRef = useRef<number | null>(null);
  const isHoveredRef = useRef(false);
  const isFocusWithinRef = useRef(false);

  const clearHideTimer = () => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const scheduleHide = (delayMs: number) => {
    clearHideTimer();
    hideTimerRef.current = window.setTimeout(() => {
      if (!isHoveredRef.current && !isFocusWithinRef.current) {
        setDockRevealed(false);
      }
      hideTimerRef.current = null;
    }, delayMs);
  };

  useEffect(() => {
    if (isMobile || !visible) {
      clearHideTimer();
      return;
    }
    setDockRevealed(true);
    scheduleHide(DOCK_AUTO_HIDE_MS);
    return clearHideTimer;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, isMobile]);

  const prevMinimizedCountRef = useRef(0);
  const minimizedCount = Object.values(windows).filter((w) => w.isOpen && w.isMinimized).length;

  useEffect(() => {
    if (!isMobile && visible && minimizedCount > prevMinimizedCountRef.current) {
      clearHideTimer();
      setDockRevealed(true);
      scheduleHide(2200);
    }
    prevMinimizedCountRef.current = minimizedCount;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minimizedCount, isMobile, visible]);

  const handleDockReveal = () => {
    isHoveredRef.current = true;
    clearHideTimer();
    setDockRevealed(true);
  };

  const handleDockHandleClick = () => {
    clearHideTimer();
    setDockRevealed(true);
    scheduleHide(DOCK_AUTO_HIDE_MS);
  };

  const handleDockLeave = () => {
    isHoveredRef.current = false;
    scheduleHide(DOCK_LEAVE_HIDE_MS);
  };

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

  const isDockShown = visible && dockRevealed;

  return (
    <>
      {visible && (
        <div
          className="dock-hotzone"
          data-testid="dock-hotzone"
          onMouseEnter={handleDockReveal}
        >
          <button
            type="button"
            className={`dock-handle ${isDockShown ? 'is-hidden' : ''}`}
            tabIndex={isDockShown ? -1 : 0}
            aria-label={locale === 'es' ? 'Mostrar barra de aplicaciones' : 'Reveal application dock'}
            onClick={handleDockHandleClick}
          />
        </div>
      )}
      <nav
        className={`os-dock-wrapper ${visible ? '' : 'is-hidden'} ${
          isDockShown ? '' : 'is-autohidden'
        }`}
        aria-label={locale === 'es' ? 'Barra de aplicaciones' : 'Application dock'}
        data-testid="os-dock"
        onMouseEnter={handleDockReveal}
        onMouseLeave={handleDockLeave}
        onFocus={() => {
          isFocusWithinRef.current = true;
          clearHideTimer();
          setDockRevealed(true);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            isFocusWithinRef.current = false;
            scheduleHide(DOCK_LEAVE_HIDE_MS);
          }
        }}
      >
        <div className="os-dock">
          {MAIN_DOCK_APPS.map(({ id, icon: Icon }) => {
            const win = windows[id];
            const isOpen = win.isOpen;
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
                {isOpen && (
                  <span
                    className={`dock-item-dot ${win.isMinimized ? 'is-minimized' : ''}`}
                    aria-hidden="true"
                  />
                )}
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
            {windows.trash.isOpen && (
              <span
                className={`dock-item-dot ${windows.trash.isMinimized ? 'is-minimized' : ''}`}
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </nav>
    </>
  );
}
