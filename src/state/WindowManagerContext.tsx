import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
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
  | 'about-photo-2'
  | 'project'
  | 'case-study'
  | 'experience'
  | 'services'
  | 'skills'
  | 'cert-preview'
  | 'cert-list'
  | 'events'
  | 'event-item';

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
  selectedServiceTitle: string | null;
  fileWindows: FloatingFileWindow[];
  setSelectedProjectId: (id: string) => void;
  setSelectedServiceTitle: (title: string | null) => void;
  markVisited: (id: AppId) => void;
  openApp: (id: AppId, options?: { projectId?: string; serviceTitle?: string }) => void;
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
  updateFileWindowRef: (id: string, refId: string, title: string) => void;
}

const FINDER_IDS: AppId[] = [
  'about',
  'projects',
  'skills',
  'certificates',
  'events',
];

function getFolderFileCount(id: AppId): number {
  const data = PORTFOLIO_DATA.es;
  if (id === 'projects') return data.projects.length + data.caseStudies.length;
  if (id === 'certificates') return data.certificates.length;
  if (id === 'events') return data.events.length;
  if (id === 'about') return data.profile.secondaryPhoto ? 5 : 4;
  return 1;
}

function getCompactFinderRect(id: AppId) {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
  const isFinder = FINDER_IDS.includes(id);

  if (isFinder) {
    if (id === 'about') {
      const w = Math.min(540, vw - 40);
      const h = Math.min(340, vh - 180);
      return {
        position: { x: 16, y: 46 },
        size: { width: w, height: h },
      };
    }

    const count = getFolderFileCount(id);
    const maxCols = vw >= 1100 && count >= 7 ? 4 : 3;
    const cols = Math.min(maxCols, Math.max(1, count));
    const rows = Math.ceil(count / cols);
    const w = Math.max(460, Math.min(vw - 48, 224 + cols * 182));
    const h = Math.max(300, Math.min(vh - 130, 128 + rows * 168));
    return {
      position: { x: Math.max(24, Math.round((vw - w) / 2) - 40), y: 62 },
      size: { width: w, height: h },
    };
  }

  const isLargeStandalone = id === 'services' || id === 'experience';
  const w = isLargeStandalone ? Math.min(820, vw - 60) : Math.min(680, vw - 60);
  const h = isLargeStandalone ? Math.min(580, vh - 130) : Math.min(450, vh - 150);
  return {
    position: { x: Math.max(40, Math.round((vw - w) / 2)), y: Math.max(52, Math.round((vh - h) / 2 - 14)) },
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
  const [selectedServiceTitle, setSelectedServiceTitle] = useState<string | null>(null);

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
          const openFullScreen =
            params.kind === 'project' ||
            params.kind === 'case-study' ||
            params.kind === 'event-item';
          const fallbackRect = openFullScreen
            ? getExpandedRect()
            : getLargeFileRect(prev.length % 4);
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
              isExpanded: openFullScreen,
            },
          ];
        });
        return z;
      });
    },
    []
  );

  const openApp = useCallback(
    (id: AppId, options?: { projectId?: string; serviceTitle?: string }) => {
      if (options?.projectId) {
        setSelectedProjectId(options.projectId);
      }
      if (options?.serviceTitle !== undefined) {
        setSelectedServiceTitle(options.serviceTitle);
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

      // Auto-open About Me markdown & photo windows matching Saúl's preferred layout
      if (id === 'about') {
        const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
        const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
        const photoW = Math.min(430, Math.max(320, Math.round(vw * 0.33)));
        const photoH = Math.min(520, Math.max(380, vh - 210));
        const mdX = Math.max(450, Math.round(vw * 0.42));
        const mdW = Math.max(540, vw - mdX - 24);
        const mdH = Math.max(460, vh - 110);
        openFileWindow({
          id: 'file-about-md',
          title: 'sobre_mi.md',
          kind: 'about-md',
          position: { x: Math.min(mdX, Math.max(24, vw - mdW - 16)), y: 46 },
          size: { width: Math.min(mdW, vw - 32), height: mdH },
        });
        openFileWindow({
          id: 'file-about-photo',
          title: 'IMG_Saul.png',
          kind: 'about-photo',
          position: { x: Math.min(54, Math.max(16, vw - photoW - 20)), y: 84 },
          size: { width: photoW, height: photoH },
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

  const updateFileWindowRef = useCallback((id: string, refId: string, title: string) => {
    setFileWindows((prev) =>
      prev.map((f) => (f.id === id ? { ...f, refId, title } : f))
    );
  }, []);

  const value = useMemo<WindowManagerContextValue>(
    () => ({
      windows,
      activeApp,
      visitedApps,
      selectedProjectId,
      selectedServiceTitle,
      fileWindows,
      setSelectedProjectId,
      setSelectedServiceTitle,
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
      updateFileWindowRef,
    }),
    [
      windows,
      activeApp,
      visitedApps,
      selectedProjectId,
      selectedServiceTitle,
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
      updateFileWindowRef,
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
