import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { AppId } from '../types/portfolio';

export interface WindowState {
  id: AppId;
  isOpen: boolean;
  isMinimized: boolean;
  isMinimizing: boolean;
  isExpanded: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
}

interface WindowManagerContextValue {
  windows: Record<AppId, WindowState>;
  activeApp: AppId | null;
  visitedApps: AppId[];
  selectedProjectId: string;
  setSelectedProjectId: (id: string) => void;
  markVisited: (id: AppId) => void;
  openApp: (id: AppId, options?: { projectId?: string }) => void;
  closeApp: (id: AppId) => void;
  minimizeApp: (id: AppId) => void;
  toggleMaximizeApp: (id: AppId) => void;
  focusApp: (id: AppId) => void;
  moveApp: (id: AppId, position: { x: number; y: number }) => void;
  resizeApp: (id: AppId, size: { width: number; height: number }) => void;
}

function getExpandedRect() {
  if (typeof window === 'undefined') {
    return { position: { x: 32, y: 46 }, size: { width: 1120, height: 640 } };
  }
  const padX = Math.max(24, Math.min(44, Math.round(window.innerWidth * 0.03)));
  return {
    position: { x: padX, y: 46 },
    size: {
      width: Math.max(460, window.innerWidth - padX * 2),
      height: Math.max(360, window.innerHeight - 134),
    },
  };
}

function getCompactRect(id: AppId) {
  const offsets: Record<AppId, { x: number; y: number; w: number; h: number }> = {
    about: { x: 110, y: 74, w: 760, h: 540 },
    experience: { x: 130, y: 78, w: 800, h: 550 },
    projects: { x: 120, y: 68, w: 860, h: 550 },
    services: { x: 150, y: 84, w: 780, h: 520 },
    skills: { x: 140, y: 74, w: 800, h: 540 },
    certificates: { x: 165, y: 86, w: 760, h: 500 },
    events: { x: 185, y: 98, w: 720, h: 460 },
    terminal: { x: 160, y: 90, w: 720, h: 460 },
    contact: { x: 200, y: 102, w: 660, h: 450 },
    trash: { x: 210, y: 110, w: 620, h: 420 },
  };
  const cfg = offsets[id];
  return {
    position: { x: cfg.x, y: cfg.y },
    size: { width: cfg.w, height: cfg.h },
  };
}

const APP_IDS: AppId[] = [
  'about',
  'experience',
  'projects',
  'services',
  'skills',
  'certificates',
  'events',
  'terminal',
  'contact',
  'trash',
];

function createInitialWindows(): Record<AppId, WindowState> {
  const expanded = getExpandedRect();
  const map = {} as Record<AppId, WindowState>;
  for (const id of APP_IDS) {
    map[id] = {
      id,
      isOpen: false,
      isMinimized: false,
      isMinimizing: false,
      isExpanded: true,
      position: { ...expanded.position },
      size: { ...expanded.size },
      zIndex: 10,
    };
  }
  return map;
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(null);

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<Record<AppId, WindowState>>(createInitialWindows);
  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [visitedApps, setVisitedApps] = useState<AppId[]>([]);
  const [, setTopZ] = useState(20);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');

  const markVisited = useCallback((id: AppId) => {
    setVisitedApps((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const openApp = useCallback(
    (id: AppId, options?: { projectId?: string }) => {
      if (options?.projectId) {
        setSelectedProjectId(options.projectId);
      }
      markVisited(id);
      const expanded = getExpandedRect();
      setTopZ((prevZ) => {
        const nextZ = prevZ + 1;
        setWindows((prev) => {
          const wasOpen = prev[id].isOpen;
          return {
            ...prev,
            [id]: {
              ...prev[id],
              isOpen: true,
              isMinimized: false,
              isMinimizing: false,
              // Always open freshly clicked folders/apps in expanded mode
              ...(wasOpen
                ? {}
                : {
                    isExpanded: true,
                    position: expanded.position,
                    size: expanded.size,
                  }),
              zIndex: nextZ,
            },
          };
        });
        return nextZ;
      });
      setActiveApp(id);
    },
    [markVisited]
  );

  const closeApp = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isOpen: false,
        isMinimized: false,
        isMinimizing: false,
        isExpanded: true,
      },
    }));
    setActiveApp((prev) => (prev === id ? null : prev));
  }, []);

  const minimizeApp = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isMinimizing: true,
      },
    }));
    setActiveApp((prev) => (prev === id ? null : prev));
    window.setTimeout(() => {
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          isMinimizing: false,
          isMinimized: true,
        },
      }));
    }, 280);
  }, []);

  const toggleMaximizeApp = useCallback((id: AppId) => {
    const expanded = getExpandedRect();
    const compact = getCompactRect(id);
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setWindows((prev) => {
        const nextExpanded = !prev[id].isExpanded;
        return {
          ...prev,
          [id]: {
            ...prev[id],
            isExpanded: nextExpanded,
            isMinimized: false,
            isMinimizing: false,
            position: nextExpanded ? expanded.position : compact.position,
            size: nextExpanded ? expanded.size : compact.size,
            zIndex: nextZ,
          },
        };
      });
      return nextZ;
    });
    setActiveApp(id);
  }, []);

  const focusApp = useCallback((id: AppId) => {
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          isMinimized: false,
          isMinimizing: false,
          zIndex: nextZ,
        },
      }));
      return nextZ;
    });
    setActiveApp(id);
  }, []);

  const moveApp = useCallback((id: AppId, position: { x: number; y: number }) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isExpanded: false,
        position,
      },
    }));
  }, []);

  const resizeApp = useCallback((id: AppId, size: { width: number; height: number }) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isExpanded: false,
        size,
      },
    }));
  }, []);

  const value = useMemo<WindowManagerContextValue>(
    () => ({
      windows,
      activeApp,
      visitedApps,
      selectedProjectId,
      setSelectedProjectId,
      markVisited,
      openApp,
      closeApp,
      minimizeApp,
      toggleMaximizeApp,
      focusApp,
      moveApp,
      resizeApp,
    }),
    [
      windows,
      activeApp,
      visitedApps,
      selectedProjectId,
      markVisited,
      openApp,
      closeApp,
      minimizeApp,
      toggleMaximizeApp,
      focusApp,
      moveApp,
      resizeApp,
    ]
  );

  return <WindowManagerContext.Provider value={value}>{children}</WindowManagerContext.Provider>;
}

export function useWindowManager(): WindowManagerContextValue {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) {
    throw new Error('useWindowManager must be used within WindowManagerProvider');
  }
  return ctx;
}
