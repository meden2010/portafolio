import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { RotateCcw, X } from 'lucide-react';
import { AboutApp } from './apps/AboutApp';
import { ContactApp } from './apps/ContactApp';
import { EventsApp } from './apps/EventsApp';
import { ExperienceApp } from './apps/ExperienceApp';
import { ProjectsApp } from './apps/ProjectsApp';
import { ServicesApp } from './apps/ServicesApp';
import { SystemMonitorApp } from './apps/SystemMonitorApp';
import { TerminalApp } from './apps/TerminalApp';
import { TrashApp } from './apps/TrashApp';
import { CvModal } from './components/os/CvModal';
import { DesktopIcon, type IconVariant } from './components/os/DesktopIcon';
import { DesktopWidgets } from './components/os/DesktopWidgets';
import { Dock } from './components/os/Dock';
import { FloatingFileWindowView } from './components/os/FloatingFileWindow';
import { FinderFolderView, type FinderFolderId } from './components/os/FinderFolderShell';
import { ImageLightboxProvider } from './components/os/ImageLightbox';
import { QuickLauncher } from './components/os/QuickLauncher';
import { TopBar } from './components/os/TopBar';
import { Window } from './components/os/Window';
import { PreferencesProvider, usePreferences } from './state/PreferencesContext';
import { WindowManagerProvider, useWindowManager } from './state/WindowManagerContext';
import type { AppId } from './types/portfolio';
import { isMobileViewport, useIsMobileViewport } from './utils/viewport';

const LazyMacBookScene = lazy(() =>
  import('./components/3d/MacBookScene').then((mod) => ({ default: mod.MacBookScene }))
);

const LazyBugRoidsApp = lazy(() =>
  import('./apps/BugRoidsApp').then((mod) => ({ default: mod.BugRoidsApp }))
);

const INTRO_SEEN_KEY = 'portfolio_intro_seen';

class IntroErrorBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function shouldSkipIntroByDefault(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('replayIntro') === '1') return false;
  if (params.get('skipIntro') === '1') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  if (isMobileViewport()) return true;
  try {
    if (window.sessionStorage.getItem(INTRO_SEEN_KEY) === '1') return true;
  } catch {
    // Ignore storage errors
  }
  return false;
}

class GameErrorBoundary extends Component<
  { locale: 'es' | 'en'; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Keep desktop usable if lazy game chunk fails to load
  }

  render() {
    if (this.state.hasError) {
      const isEs = this.props.locale === 'es';
      return (
        <div className="bugroids-shell" style={{ alignItems: 'center', justifyContent: 'center', gap: 12, padding: 20, textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: 12, color: '#f8d820' }}>
            {isEs ? 'BUG-ROIDS // NO SE PUDO CARGAR EL MÓDULO' : 'BUG-ROIDS // FAILED TO LOAD MODULE'}
          </p>
          <button
            type="button"
            className="bugroids-arcade-btn"
            onClick={() => this.setState({ hasError: false })}
          >
            {isEs ? 'REINTENTAR' : 'RETRY'}
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function DesktopShell() {
  const { content, locale, themeTransitioning, localeTransitioning } = usePreferences();
  const {
    openApp,
    fileWindows,
    openCount,
    closedSnapshotCount,
    undoCloseAll,
    dismissUndoCloseAll,
  } = useWindowManager();
  const isMobile = useIsMobileViewport();
  const mobileSheetOpen = isMobile && openCount > 0;

  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [quickLauncherOpen, setQuickLauncherOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickLauncherOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  }));

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntroByDefault());
  const [revealStage, setRevealStage] = useState<'writing' | 'settled'>(() =>
    shouldSkipIntroByDefault() ? 'settled' : 'writing'
  );
  const [writeProgress, setWriteProgress] = useState<number>(() =>
    shouldSkipIntroByDefault() ? 100 : 0
  );
  const [chromeVisible, setChromeVisible] = useState<boolean>(() => shouldSkipIntroByDefault());

  const runLiquidGlassReveal = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setWriteProgress(100);
      setRevealStage('settled');
      setChromeVisible(true);
      return;
    }

    setRevealStage('writing');
    setWriteProgress(0);
    setChromeVisible(false);

    const start = performance.now();
    const writeDuration = 1100;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / writeDuration) * 100);
      setWriteProgress(pct);
      if (pct < 100) {
        window.requestAnimationFrame(tick);
      } else {
        setRevealStage('settled');
        setChromeVisible(true);
      }
    };

    window.requestAnimationFrame(tick);
  }, []);

  const handleIntroComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // Ignore storage errors
    }
    setShowIntro(false);
    runLiquidGlassReveal();
  }, [runLiquidGlassReveal]);

  const handleReplayIntro = useCallback(() => {
    setChromeVisible(false);
    setWriteProgress(0);
    setRevealStage('writing');
    setShowIntro(true);
  }, []);

  useEffect(() => {
    if (!showIntro && writeProgress === 0 && !chromeVisible) {
      runLiquidGlassReveal();
    }
  }, [showIntro, writeProgress, chromeVisible, runLiquidGlassReveal]);

  // Responsive macOS desktop coordinates (zero horizontal overflow on 768px tablet & up)
  const desktopIcons = useMemo(() => {
    const { w, h } = viewport;
    const colRight = Math.max(w - 122, 480);
    const colRightInner = Math.max(w - 234, 360);
    const rowStep = h < 660 ? 86 : 102;
    const bottomRow = Math.max(h - 172, 60 + rowStep * 4);

    return [
      {
        id: 'resume',
        label: locale === 'es' ? 'CV_Saul.pdf' : 'Resume.pdf',
        variant: 'pdf' as IconVariant,
        pos: { x: 24, y: bottomRow },
        action: () => setCvModalOpen(true),
      },
      {
        id: 'about',
        label: content.ui.apps.about.desktopLabel,
        variant: 'folder' as IconVariant,
        pos: { x: 138, y: bottomRow },
        action: () => openApp('about', { locale }),
      },
      {
        id: 'projects',
        label: content.ui.apps.projects.desktopLabel,
        variant: 'projects' as IconVariant,
        pos: { x: colRightInner, y: 60 },
        action: () => openApp('projects'),
      },
      {
        id: 'experience',
        label: content.ui.apps.experience.desktopLabel,
        variant: 'experience' as IconVariant,
        pos: { x: colRight, y: 60 },
        action: () => openApp('experience'),
      },
      {
        id: 'services',
        label: content.ui.apps.services.desktopLabel,
        variant: 'services' as IconVariant,
        pos: { x: colRightInner, y: 60 + rowStep },
        action: () => openApp('services'),
      },
      {
        id: 'skills',
        label: content.ui.apps.skills.desktopLabel,
        variant: 'skills' as IconVariant,
        pos: { x: colRight, y: 60 + rowStep },
        action: () => openApp('skills'),
      },
      {
        id: 'certificates',
        label: content.ui.apps.certificates.desktopLabel,
        variant: 'folder' as IconVariant,
        pos: { x: colRightInner, y: 60 + rowStep * 2 },
        action: () => openApp('certificates'),
      },
      {
        id: 'events',
        label: content.ui.apps.events.desktopLabel,
        variant: 'events' as IconVariant,
        pos: { x: colRight, y: 60 + rowStep * 2 },
        action: () => openApp('events'),
      },
      {
        id: 'terminal',
        label: content.ui.apps.terminal.desktopLabel,
        variant: 'terminal' as IconVariant,
        pos: { x: colRightInner, y: 60 + rowStep * 3 },
        action: () => openApp('terminal'),
      },
      {
        id: 'contact',
        label: content.ui.apps.contact.desktopLabel,
        variant: 'contact' as IconVariant,
        pos: { x: colRight, y: 60 + rowStep * 3 },
        action: () => openApp('contact'),
      },
      {
        id: 'trash',
        label: content.ui.apps.trash.desktopLabel,
        variant: 'trash' as IconVariant,
        pos: { x: colRight, y: bottomRow },
        action: () => openApp('trash'),
      },
    ];
  }, [content.ui.apps, locale, openApp, viewport]);

  const useUnifiedAbout = isMobile || viewport.w < 1150;

  const finderFolders: FinderFolderId[] = useUnifiedAbout
    ? ['certificates']
    : ['about', 'certificates'];

  const standaloneApps: { id: AppId; noPadding?: boolean; render: () => JSX.Element }[] = [
    ...(useUnifiedAbout ? [{ id: 'about' as AppId, render: () => <AboutApp /> }] : []),
    { id: 'projects', noPadding: true, render: () => <ProjectsApp /> },
    { id: 'events', noPadding: true, render: () => <EventsApp /> },
    { id: 'experience', render: () => <ExperienceApp /> },
    { id: 'services', render: () => <ServicesApp /> },
    { id: 'skills', render: () => <SystemMonitorApp /> },
    { id: 'terminal', noPadding: true, render: () => <TerminalApp /> },
    { id: 'contact', render: () => <ContactApp /> },
    { id: 'trash', render: () => <TrashApp /> },
    {
      id: 'bugroids',
      noPadding: true,
      render: () => (
        <GameErrorBoundary locale={locale}>
          <Suspense fallback={null}>
            <LazyBugRoidsApp />
          </Suspense>
        </GameErrorBoundary>
      ),
    },
  ];

  return (
    <main
      className={`os-root ${localeTransitioning ? 'is-locale-switching' : ''}`}
      data-testid="os-desktop"
    >
      <div className="os-backdrop-vignette" aria-hidden="true" />
      <div
        className={`theme-transition-overlay ${themeTransitioning ? 'is-active' : ''}`}
        aria-hidden="true"
      />

      <div
        className="os-desktop-layer"
        // @ts-expect-error React 18 supports boolean inert attribute natively in modern browsers
        inert={showIntro ? '' : undefined}
      >
        <TopBar
          visible={chromeVisible}
          onReplayIntro={handleReplayIntro}
          onOpenCvModal={() => setCvModalOpen(true)}
          onOpenQuickLauncher={() => setQuickLauncherOpen(true)}
        />

        <div
          className="os-chrome-layer"
          // @ts-expect-error React 18 supports boolean inert attribute natively in modern browsers
          inert={mobileSheetOpen ? '' : undefined}
        >
          <DesktopWidgets
            revealStage={revealStage}
            writeProgress={writeProgress}
            chromeVisible={chromeVisible}
            onOpenCvModal={() => setCvModalOpen(true)}
          />

          {/* Free-draggable Desktop Icons on PC/Tablet, clean app grid on mobile */}
          <div className="desktop-icons-free-layer">
            {desktopIcons
              .filter((item) => !isMobile || (item.id !== 'resume' && item.id !== 'contact'))
              .map((item, idx) => (
              <DesktopIcon
                key={item.id}
                label={item.label}
                variant={item.variant}
                visible={chromeVisible}
                staggerIndex={idx}
                initialPos={item.pos}
                testId={`desktop-icon-${item.id}`}
                onClick={item.action}
              />
            ))}
          </div>
        </div>

        {/* Compact Finder Folder Windows */}
        {finderFolders.map((folderId) => (
          <Window
            key={folderId}
            id={folderId}
            title={content.ui.apps[folderId].title}
            noPadding
          >
            <FinderFolderView initialFolder={folderId} />
          </Window>
        ))}

        {/* Separate floating File Viewer Windows (aboutme.md, IMG_Saul.png, Cert previews, Event details) */}
        {fileWindows.map((file) => (
          <FloatingFileWindowView key={file.id} file={file} />
        ))}

        {/* Direct-open standalone apps (Projects split-pane, Experience, Services, Skills, Terminal, Contact, Trash + unified About on mobile) */}
        {standaloneApps.map(({ id, noPadding, render }) => (
          <Window key={id} id={id} title={content.ui.apps[id].title} noPadding={noPadding}>
            {render()}
          </Window>
        ))}

        <Dock visible={chromeVisible} onOpenCvModal={() => setCvModalOpen(true)} />

        {closedSnapshotCount > 0 && (
          <div
            className="os-undo-toast"
            role="status"
            aria-live="polite"
            data-testid="undo-close-all-toast"
          >
            <span>
              {locale === 'es'
                ? `Se cerraron ${closedSnapshotCount} ventanas`
                : `Closed ${closedSnapshotCount} windows`}
            </span>
            <button
              type="button"
              className="action-btn is-primary os-undo-toast-btn"
              onClick={undoCloseAll}
              data-testid="undo-close-all-btn"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>{locale === 'es' ? 'Deshacer' : 'Undo'}</span>
            </button>
            <button
              type="button"
              className="action-btn touch-icon-btn"
              onClick={dismissUndoCloseAll}
              aria-label={locale === 'es' ? 'Descartar notificación' : 'Dismiss notification'}
            >
              <X size={13} aria-hidden="true" />
            </button>
          </div>
        )}

        <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />

        <QuickLauncher
          open={quickLauncherOpen}
          onClose={() => setQuickLauncherOpen(false)}
          onOpenCvModal={() => setCvModalOpen(true)}
        />
      </div>

      {showIntro && (
        <IntroErrorBoundary onError={handleIntroComplete}>
          <Suspense fallback={null}>
            <LazyMacBookScene onComplete={handleIntroComplete} />
          </Suspense>
        </IntroErrorBoundary>
      )}
    </main>
  );
}

export default function App() {
  return (
    <PreferencesProvider>
      <WindowManagerProvider>
        <ImageLightboxProvider>
          <DesktopShell />
        </ImageLightboxProvider>
      </WindowManagerProvider>
    </PreferencesProvider>
  );
}
