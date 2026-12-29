import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import type { AppId, Locale } from '../types/portfolio';
import { isMobileViewport } from '../utils/viewport';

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
  openCount: number;
  topmostFileId: string | null;
  closedSnapshotCount: number;
  setSelectedProjectId: (id: string) => void;
  setSelectedServiceTitle: (title: string | null) => void;
  markVisited: (id: AppId) => void;
  openApp: (
    id: AppId,
    options?: { projectId?: string; serviceTitle?: string; locale?: Locale }
  ) => void;
  closeApp: (id: AppId) => void;
  closeAllWindows: () => void;
  undoCloseAll: () => void;
  dismissUndoCloseAll: () => void;
  resetWindowLayouts: () => void;
  closeTopmostWindow: () => boolean;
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

const FINDER_IDS: AppId[] = ['about', 'certificates'];
const VISITED_STORAGE_KEY = 'portfolio_visited_apps';

function getFolderFileCount(id: AppId): number {
  const data = PORTFOLIO_DATA.es;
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
      const leftW = Math.min(440, Math.max(320, Math.round(vw * 0.32)));
      const finderH = Math.min(270, Math.max(220, Math.round((vh - 140) * 0.4)));
      return {
        position: { x: 16, y: 46 },
        size: { width: leftW, height: finderH },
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

  const isLargeStandalone =
    id === 'projects' ||
    id === 'events' ||
    id === 'services' ||
    id === 'experience' ||
    id === 'skills';
  const isArcade = id === 'bugroids';
  const w = isArcade
    ? Math.min(760, vw - 48)
    : isLargeStandalone
      ? Math.min(860, vw - 48)
      : Math.min(680, vw - 48);
  const h = isArcade
    ? Math.min(540, vh - 124)
    : isLargeStandalone
      ? Math.min(600, vh - 124)
      : Math.min(460, vh - 144);
  return {
    position: {
      x: Math.max(24, Math.round((vw - w) / 2)),
      y: Math.max(48, Math.round((vh - h) / 2 - 12)),
    },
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
  'bugroids',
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

function loadVisitedApps(): AppId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.sessionStorage.getItem(VISITED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is AppId => APP_IDS.includes(item));
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(null);

export function WindowManagerProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<Record<AppId, WindowState>>(createInitialWindows);
  const [fileWindows, setFileWindows] = useState<FloatingFileWindow[]>([]);
  const [activeApp, setActiveApp] = useState<AppId | null>(null);
  const [visitedApps, setVisitedApps] = useState<AppId[]>(loadVisitedApps);
  const [, setTopZ] = useState(24);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [selectedServiceTitle, setSelectedServiceTitle] = useState<string | null>(null);
  const [closedSnapshot, setClosedSnapshot] = useState<{
    windows: Record<AppId, WindowState>;
    fileWindows: FloatingFileWindow[];
    activeApp: AppId | null;
    count: number;
  } | null>(null);
  const undoTimerRef = useRef<number | null>(null);
  const mobileHistoryPushedRef = useRef(false);

  const clearUndoTimer = useCallback(() => {
    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
  }, []);

  const dismissUndoCloseAll = useCallback(() => {
    clearUndoTimer();
    setClosedSnapshot(null);
  }, [clearUndoTimer]);

  useEffect(() => clearUndoTimer, [clearUndoTimer]);

  const openWindowsList = useMemo(
    () => APP_IDS.map((id) => windows[id]).filter((w) => w.isOpen && !w.isMinimized),
    [windows]
  );

  const openCount = openWindowsList.length + fileWindows.length;

  const topmostFileId = useMemo(() => {
    let bestZ = -1;
    let bestFile: string | null = null;
    for (const w of openWindowsList) {
      if (w.zIndex > bestZ) {
        bestZ = w.zIndex;
        bestFile = null;
      }
    }
    for (const f of fileWindows) {
      if (f.zIndex >= bestZ) {
        bestZ = f.zIndex;
        bestFile = f.id;
      }
    }
    return bestFile;
  }, [openWindowsList, fileWindows]);

  const markVisited = useCallback((id: AppId) => {
    setVisitedApps((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.sessionStorage.setItem(VISITED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const pushMobileSheetHistory = useCallback(() => {
    if (!isMobileViewport() || mobileHistoryPushedRef.current) return;
    try {
      window.history.pushState({ osSheet: true }, '');
      // guardian-ignore: reset to false in onPopState (line 474) and when openCount === 0 (line 484)
      mobileHistoryPushedRef.current = true;
    } catch {
      // Ignore history API restrictions
    }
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
      pushMobileSheetHistory();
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
    [pushMobileSheetHistory]
  );

  const openApp = useCallback(
    (id: AppId, options?: { projectId?: string; serviceTitle?: string; locale?: Locale }) => {
      if (options?.projectId) {
        setSelectedProjectId(options.projectId);
      }
      if (options?.serviceTitle !== undefined) {
        setSelectedServiceTitle(options.serviceTitle);
      }
      markVisited(id);
      dismissUndoCloseAll();

      const mobile = isMobileViewport();
      if (mobile) {
        pushMobileSheetHistory();
        setFileWindows([]);
      }

      const compactRect = getCompactFinderRect(id);
      setTopZ((prevZ) => {
        const nextZ = prevZ + 1;
        setWindows((prev) => {
          const next = mobile ? createInitialWindows() : { ...prev };
          const wasOpen = !mobile && prev[id].isOpen;
          next[id] = {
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
          };
          return next;
        });
        return nextZ;
      });
      setActiveApp(id);

      // On wide desktop (>=1150px) only: auto-open About Me markdown & photo windows with zero overlap
      const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
      if (id === 'about' && !mobile && vw >= 1150) {
        const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
        const leftW = compactRect.size.width;
        const finderH = compactRect.size.height;
        const photoY = 46 + finderH + 12;
        const photoH = Math.max(240, vh - photoY - 86);
        const mdX = 16 + leftW + 14;
        const mdW = Math.max(440, vw - mdX - 16);
        const mdH = Math.max(460, vh - 132);
        const docLang = options?.locale ?? (document.documentElement.lang === 'en' ? 'en' : 'es');
        openFileWindow({
          id: 'file-about-photo',
          title: 'IMG_Saul.png',
          kind: 'about-photo',
          position: { x: 16, y: photoY },
          size: { width: leftW, height: photoH },
        });
        openFileWindow({
          id: 'file-about-md',
          title: docLang === 'en' ? 'about_me.md' : 'sobre_mi.md',
          kind: 'about-md',
          position: { x: Math.min(mdX, Math.max(24, vw - mdW - 16)), y: 46 },
          size: { width: Math.min(mdW, vw - 32), height: mdH },
        });
      }
    },
    [dismissUndoCloseAll, markVisited, openFileWindow, pushMobileSheetHistory]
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
    if (id === 'about') {
      setFileWindows((prev) =>
        prev.filter((f) => f.id !== 'file-about-md' && f.id !== 'file-about-photo')
      );
    }
    setActiveApp((prev) => (prev === id ? null : prev));
  }, []);

  const closeAllWindows = useCallback(() => {
    const visibleAppCount = APP_IDS.filter(
      (id) => windows[id].isOpen && !windows[id].isMinimized
    ).length;
    const totalClosed = visibleAppCount + fileWindows.length;
    if (totalClosed > 0 && !isMobileViewport()) {
      const snapshotWindows = {} as Record<AppId, WindowState>;
      for (const id of APP_IDS) {
        const win = windows[id];
        snapshotWindows[id] = {
          ...win,
          ...(win.isMinimizing ? { isMinimizing: false, isMinimized: true } : {}),
          position: { ...win.position },
          size: { ...win.size },
        };
      }
      const snapshotFiles = fileWindows.map((f) => ({
        ...f,
        position: { ...f.position },
        size: { ...f.size },
      }));
      clearUndoTimer();
      setClosedSnapshot({
        windows: snapshotWindows,
        fileWindows: snapshotFiles,
        activeApp,
        count: totalClosed,
      });
      undoTimerRef.current = window.setTimeout(() => {
        setClosedSnapshot(null);
        undoTimerRef.current = null;
      }, 6500);
    } else {
      dismissUndoCloseAll();
    }
    setWindows(createInitialWindows());
    setFileWindows([]);
    setActiveApp(null);
  }, [activeApp, clearUndoTimer, dismissUndoCloseAll, fileWindows, windows]);

  const undoCloseAll = useCallback(() => {
    if (!closedSnapshot) return;
    clearUndoTimer();
    setWindows(closedSnapshot.windows);
    setFileWindows(closedSnapshot.fileWindows);
    setActiveApp(closedSnapshot.activeApp);
    setClosedSnapshot(null);
  }, [clearUndoTimer, closedSnapshot]);

  const resetWindowLayouts = useCallback(() => {
    dismissUndoCloseAll();
    setWindows((prev) => {
      const next = { ...prev };
      for (const id of APP_IDS) {
        const rect = getCompactFinderRect(id);
        next[id] = {
          ...prev[id],
          isExpanded: false,
          isMinimized: false,
          isMinimizing: false,
          position: rect.position,
          size: rect.size,
        };
      }
      return next;
    });
    setFileWindows((prev) =>
      prev.map((f, idx) => {
        const rect = getLargeFileRect(idx % 4);
        return {
          ...f,
          isExpanded: false,
          position: rect.position,
          size: rect.size,
        };
      })
    );
  }, [dismissUndoCloseAll]);

  const closeFileWindow = useCallback((id: string) => {
    setFileWindows((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const closeTopmostWindow = useCallback(() => {
    let bestZ = -1;
    let bestTarget: { type: 'app'; id: AppId } | { type: 'file'; id: string } | null = null;

    for (const w of openWindowsList) {
      if (w.zIndex > bestZ) {
        bestZ = w.zIndex;
        bestTarget = { type: 'app', id: w.id };
      }
    }
    for (const f of fileWindows) {
      if (f.zIndex >= bestZ) {
        bestZ = f.zIndex;
        bestTarget = { type: 'file', id: f.id };
      }
    }

    if (!bestTarget) return false;
    if (bestTarget.type === 'file') {
      closeFileWindow(bestTarget.id);
    } else {
      closeApp(bestTarget.id);
    }
    return true;
  }, [openWindowsList, fileWindows, closeApp, closeFileWindow]);

  // Global Escape key closes the topmost open window (when no native <dialog open> is active)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('dialog[open]')) return;
      if (closeTopmostWindow()) {
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeTopmostWindow]);

  // Mobile Back button closes the active sheet instead of leaving the portfolio
  useEffect(() => {
    const onPopState = () => {
      if (openCount > 0) {
        mobileHistoryPushedRef.current = false;
        closeAllWindows();
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [openCount, closeAllWindows]);

  // Reset mobile history flag when all windows are closed via UI buttons
  useEffect(() => {
    if (openCount === 0 && mobileHistoryPushedRef.current) {
      mobileHistoryPushedRef.current = false;
    }
  }, [openCount]);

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

  const focusApp = useCallback((id: AppId) => {
    setTopZ((prevZ) => {
      const z = prevZ + 1;
      setWindows((prev) => ({
        ...prev,
        [id]: { ...prev[id], isMinimized: false, isMinimizing: false, zIndex: z },
      }));
      return z;
    });
    setActiveApp(id);
  }, []);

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
      openCount,
      topmostFileId,
      closedSnapshotCount: closedSnapshot?.count ?? 0,
      setSelectedProjectId,
      setSelectedServiceTitle,
      markVisited,
      openApp,
      closeApp,
      closeAllWindows,
      undoCloseAll,
      dismissUndoCloseAll,
      resetWindowLayouts,
      closeTopmostWindow,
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
      openCount,
      topmostFileId,
      closedSnapshot,
      markVisited,
      openApp,
      closeApp,
      closeAllWindows,
      undoCloseAll,
      dismissUndoCloseAll,
      resetWindowLayouts,
      closeTopmostWindow,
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
