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

export type FloatingFileKind =
  | 'about-md'
  | 'about-photo'
  | 'project'
  | 'case-study'
  | 'experience'
  | 'services'
  | 'skills'
  | 'cert-preview'
  | 'cert-list'
  | 'events';

export interface FloatingFileWindow {
  id: string;
  title: string;
  kind: FloatingFileKind;
  refId?: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
  isExpanded: boolean;
}

interface WindowManagerContextValue {
  windows: Record<AppId, WindowState>;
  activeApp: AppId | null;
  visitedApps: AppId[];
  selectedProjectId: string;
  fileWindows: FloatingFileWindow[];
  setSelectedProjectId: (id: string) => void;
  markVisited: (id: AppId) => void;
  openApp: (id: AppId, options?: { projectId?: string }) => void;
  closeApp: (id: AppId) => void;
  minimizeApp: (id: AppId) => void;
  toggleMaximizeApp: (id: AppId) => void;
  focusApp: (id: AppId) => void;
  moveApp: (id: AppId, position: { x: number; y: number }) => void;
  resizeApp: (id: AppId, size: { width: number; height: number }) => void;
  openFileWindow: (params: {
    id: string;
    title: string;
    kind: FloatingFileKind;
    refId?: string;
    size?: { width: number; height: number };
    position?: { x: number; y: number };
  }) => void;
  closeFileWindow: (id: string) => void;
  focusFileWindow: (id: string) => void;
  moveFileWindow: (id: string, position: { x: number; y: number }) => void;
  resizeFileWindow: (id: string, size: { width: number; height: number }) => void;
  toggleExpandFileWindow: (id: string) => void;
}

const FINDER_IDS: AppId[] = [
  'about',
  'projects',
  'experience',
  'services',
  'skills',
  'certificates',
  'events',
];

function getCompactFinderRect(id: AppId) {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
  const isFinder = FINDER_IDS.includes(id);

  if (isFinder) {
    const w = Math.min(620, vw - 40);
    const h = Math.min(400, vh - 150);
    return {
      position: { x: 42, y: 66 },
      size: { width: w, height: h },
    };
  }

  const w = Math.min(680, vw - 60);
  const h = Math.min(450, vh - 150);
  return {
    position: { x: Math.max(40, Math.round((vw - w) / 2)), y: Math.max(58, Math.round((vh - h) / 2 - 16)) },
    size: { width: w, height: h },
  };
}

function getExpandedRect() {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
  const padX = Math.max(24, Math.min(44, Math.round(vw * 0.03)));
  return {
    position: { x: padX, y: 46 },
    size: {
      width: Math.max(460, vw - padX * 2),
      height: Math.max(360, vh - 134),
    },
  };
}

function getLargeFileRect(indexOffset = 0) {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
  const w = Math.min(780, vw - 64);
  const h = Math.min(540, vh - 140);
  const x = Math.min(vw - w - 20, Math.max(24, Math.round(vw * 0.31) + indexOffset * 22));
  const y = Math.min(vh - h - 92, Math.max(52, 62 + indexOffset * 18));
  return { position: { x, y }, size: { width: w, height: h } };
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
  const map = {} as Record<AppId, WindowState>;
  for (const id of APP_IDS) {
    const rect = getCompactFinderRect(id);
    map[id] = {
      id,
      isOpen: false,
      isMinimized: false,
      isMinimizing: false,
      isExpanded: false,
      position: rect.position,
      size: rect.size,
      zIndex: 10,
    };
  }
  return map;
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(null);

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<Record<AppId, WindowState>>(createInitialWindows);
  const [fileWindows, setFileWindows] = useState<FloatingFileWindow[]>([]);
  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [visitedApps, setVisitedApps] = useState<AppId[]>([]);
  const [, setTopZ] = useState(24);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');

  const markVisited = useCallback((id: AppId) => {
    setVisitedApps((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const nextZIndex = useCallback(() => {
    let val = 25;
    setTopZ((prev) => {
      val = prev + 1;
      return val;
    });
    return val;
  }, []);

  const openFileWindow = useCallback(
    (params: {
      id: string;
      title: string;
      kind: FloatingFileKind;
      refId?: string;
      size?: { width: number; height: number };
      position?: { x: number; y: number };
    }) => {
      setTopZ((prevZ) => {
        const z = prevZ + 1;
        setFileWindows((prev) => {
          const existing = prev.find((f) => f.id === params.id);
          if (existing) {
            return prev.map((f) =>
              f.id === params.id ? { ...f, title: params.title, zIndex: z } : f
            );
          }
          const fallbackRect = getLargeFileRect(prev.length % 4);
          return [
            ...prev,
            {
              id: params.id,
              title: params.title,
              kind: params.kind,
              refId: params.refId,
              position: params.position ?? fallbackRect.position,
              size: params.size ?? fallbackRect.size,
              zIndex: z,
              isExpanded: false,
            },
          ];
        });
        return z;
      });
    },
    []
  );

  const openApp = useCallback(
    (id: AppId, options?: { projectId?: string }) => {
      if (options?.projectId) {
        setSelectedProjectId(options.projectId);
      }
      markVisited(id);
      const compactRect = getCompactFinderRect(id);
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
              ...(wasOpen
                ? {}
                : {
                    isExpanded: false,
                    position: compactRect.position,
                    size: compactRect.size,
                  }),
              zIndex: nextZ,
            },
          };
        });
        return nextZ;
      });
      setActiveApp(id);

      // Auto-open About Me markdown & photo windows separately (like Inika Jhamvar!)
      if (id === 'about') {
        const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
        const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
        openFileWindow({
          id: 'file-about-md',
          title: 'aboutme.md',
          kind: 'about-md',
          position: { x: Math.max(24, Math.min(vw - 660, 460)), y: 58 },
          size: { width: Math.min(640, vw - 48), height: Math.min(520, vh - 140) },
        });
        openFileWindow({
          id: 'file-about-photo',
          title: 'IMG_Saul.png',
          kind: 'about-photo',
          position: { x: 64, y: Math.max(260, vh - 405) },
          size: { width: 290, height: 310 },
        });
      }
    },
    [markVisited, openFileWindow]
  );

  const closeApp = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isOpen: false,
        isMinimized: false,
        isMinimizing: false,
        isExpanded: false,
      },
    }));
    setActiveApp((prev) => (prev === id ? null : prev));
  }, []);

  const minimizeApp = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimizing: true },
    }));
    setActiveApp((prev) => (prev === id ? null : prev));
    window.setTimeout(() => {
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], isMinimizing: false, isMinimized: true },
      }));
    }, 280);
  }, []);

  const toggleMaximizeApp = useCallback((id: AppId) => {
    const expanded = getExpandedRect();
    const compact = getCompactFinderRect(id);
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

  const focusApp = useCallback(
    (id: AppId) => {
      const z = nextZIndex();
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], isMinimized: false, isMinimizing: false, zIndex: z },
      }));
      setActiveApp(id);
    },
    [nextZIndex]
  );

  const moveApp = useCallback((id: AppId, position: { x: number; y: number }) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isExpanded: false, position },
    }));
  }, []);

  const resizeApp = useCallback((id: AppId, size: { width: number; height: number }) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isExpanded: false, size },
    }));
  }, []);

  const closeFileWindow = useCallback((id: string) => {
    setFileWindows((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const focusFileWindow = useCallback((id: string) => {
    setTopZ((prevZ) => {
      const z = prevZ + 1;
      setFileWindows((prev) => prev.map((f) => (f.id === id ? { ...f, zIndex: z } : f)));
      return z;
    });
  }, []);

  const moveFileWindow = useCallback((id: string, position: { x: number; y: number }) => {
    setFileWindows((prev) =>
      prev.map((f) => (f.id === id ? { ...f, isExpanded: false, position } : f))
    );
  }, []);

  const resizeFileWindow = useCallback((id: string, size: { width: number; height: number }) => {
    setFileWindows((prev) =>
      prev.map((f) => (f.id === id ? { ...f, isExpanded: false, size } : f))
    );
  }, []);

  const toggleExpandFileWindow = useCallback((id: string) => {
    const expanded = getExpandedRect();
    const normal = getLargeFileRect(0);
    setTopZ((prevZ) => {
      const z = prevZ + 1;
      setFileWindows((prev) =>
        prev.map((f) => {
          if (f.id !== id) return f;
          const next = !f.isExpanded;
          return {
            ...f,
            isExpanded: next,
            position: next ? expanded.position : normal.position,
            size: next ? expanded.size : normal.size,
            zIndex: z,
          };
        })
      );
      return z;
    });
  }, []);

  const value = useMemo<WindowManagerContextValue>(
    () => ({
      windows,
      activeApp,
      visitedApps,
      selectedProjectId,
      fileWindows,
      setSelectedProjectId,
      markVisited,
      openApp,
      closeApp,
      minimizeApp,
      toggleMaximizeApp,
      focusApp,
      moveApp,
      resizeApp,
      openFileWindow,
      closeFileWindow,
      focusFileWindow,
      moveFileWindow,
      resizeFileWindow,
      toggleExpandFileWindow,
    }),
    [
      windows,
      activeApp,
      visitedApps,
      selectedProjectId,
      fileWindows,
      markVisited,
      openApp,
      closeApp,
      minimizeApp,
      toggleMaximizeApp,
      focusApp,
      moveApp,
      resizeApp,
      openFileWindow,
      closeFileWindow,
      focusFileWindow,
      moveFileWindow,
      resizeFileWindow,
      toggleExpandFileWindow,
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
