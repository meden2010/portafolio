import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { AppId } from '../types/portfolio';

export interface WindowState {
  id: AppId;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
}

interface WindowManagerContextValue {
  windows: Record<AppId, WindowState>;
  activeApp: AppId | null;
  selectedProjectId: string;
  setSelectedProjectId: (id: string) => void;
  openApp: (id: AppId, options?: { projectId?: string }) => void;
  closeApp: (id: AppId) => void;
  minimizeApp: (id: AppId) => void;
  toggleMaximizeApp: (id: AppId) => void;
  focusApp: (id: AppId) => void;
  moveApp: (id: AppId, position: { x: number; y: number }) => void;
}

const INITIAL_WINDOWS: Record<AppId, WindowState> = {
  about: {
    id: 'about',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 110, y: 68 },
    size: { width: 640, height: 520 },
    zIndex: 10,
  },
  experience: {
    id: 'experience',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 145, y: 76 },
    size: { width: 700, height: 540 },
    zIndex: 10,
  },
  projects: {
    id: 'projects',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 130, y: 64 },
    size: { width: 780, height: 530 },
    zIndex: 10,
  },
  services: {
    id: 'services',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 170, y: 84 },
    size: { width: 680, height: 500 },
    zIndex: 10,
  },
  skills: {
    id: 'skills',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 155, y: 72 },
    size: { width: 720, height: 540 },
    zIndex: 10,
  },
  certificates: {
    id: 'certificates',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 190, y: 86 },
    size: { width: 650, height: 480 },
    zIndex: 10,
  },
  events: {
    id: 'events',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 220, y: 102 },
    size: { width: 580, height: 400 },
    zIndex: 10,
  },
  terminal: {
    id: 'terminal',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 180, y: 92 },
    size: { width: 640, height: 430 },
    zIndex: 10,
  },
  contact: {
    id: 'contact',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 240, y: 110 },
    size: { width: 520, height: 400 },
    zIndex: 10,
  },
  trash: {
    id: 'trash',
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 260, y: 120 },
    size: { width: 500, height: 360 },
    zIndex: 10,
  },
};

const WindowManagerContext = createContext<WindowManagerContextValue | null>(null);

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<Record<AppId, WindowState>>(INITIAL_WINDOWS);
  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [, setTopZ] = useState(20);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('guardian');

  const openApp = useCallback(
    (id: AppId, options?: { projectId?: string }) => {
      if (options?.projectId) {
        setSelectedProjectId(options.projectId);
      }
      setTopZ((prevZ) => {
        const nextZ = prevZ + 1;
        setWindows((prev) => ({
          ...prev,
          [id]: {
            ...prev[id],
            isOpen: true,
            isMinimized: false,
            zIndex: nextZ,
          },
        }));
        return nextZ;
      });
      setActiveApp(id);
    },
    []
  );

  const closeApp = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isOpen: false,
        isMinimized: false,
        isMaximized: false,
      },
    }));
    setActiveApp((prev) => (prev === id ? null : prev));
  }, []);

  const minimizeApp = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isMinimized: true,
      },
    }));
    setActiveApp((prev) => (prev === id ? null : prev));
  }, []);

  const toggleMaximizeApp = useCallback((id: AppId) => {
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          isMaximized: !prev[id].isMaximized,
          isMinimized: false,
          zIndex: nextZ,
        },
      }));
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
        position,
      },
    }));
  }, []);

  const value = useMemo<WindowManagerContextValue>(
    () => ({
      windows,
      activeApp,
      selectedProjectId,
      setSelectedProjectId,
      openApp,
      closeApp,
      minimizeApp,
      toggleMaximizeApp,
      focusApp,
      moveApp,
    }),
    [
      windows,
      activeApp,
      selectedProjectId,
      openApp,
      closeApp,
      minimizeApp,
      toggleMaximizeApp,
      focusApp,
      moveApp,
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
