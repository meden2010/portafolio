import { useCallback, useEffect, useMemo, useState } from 'react';
import { ContactApp } from './apps/ContactApp';
import { ExperienceApp } from './apps/ExperienceApp';
import { ServicesApp } from './apps/ServicesApp';
import { TerminalApp } from './apps/TerminalApp';
import { TrashApp } from './apps/TrashApp';
import { MacBookScene } from './components/3d/MacBookScene';
import { DesktopIcon, type IconVariant } from './components/os/DesktopIcon';
import { DesktopWidgets } from './components/os/DesktopWidgets';
import { Dock } from './components/os/Dock';
import { FloatingFileWindowView } from './components/os/FloatingFileWindow';
import { FinderFolderView, type FinderFolderId } from './components/os/FinderFolderShell';
import { TopBar } from './components/os/TopBar';
import { Window } from './components/os/Window';
import { PreferencesProvider, usePreferences } from './state/PreferencesContext';
import { WindowManagerProvider, useWindowManager } from './state/WindowManagerContext';
import type { AppId } from './types/portfolio';

function shouldSkipIntroByDefault(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('skipIntro') === '1') return true;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  if (window.innerWidth < 768) return true;
  return false;
}

function DesktopShell() {
  const { content, locale, themeTransitioning, localeTransitioning } = usePreferences();
  const { openApp, fileWindows } = useWindowManager();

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
    const writeDuration = 1400;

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

  const primaryCv =
    locale === 'es' ? content.profile.cvFiles.modern_es : content.profile.cvFiles.modern_en;

  // Staggered macOS desktop coordinates (free-draggable anywhere on screen!)
  const desktopIcons = useMemo(() => {
    const w = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const h = typeof window !== 'undefined' ? window.innerHeight : 720;
    const colRight = Math.max(w - 134, 720);
    const colRightInner = Math.max(w - 252, 600);
    const bottomRow = Math.max(h - 190, 420);

    return [
      {
        id: 'resume',
        label: locale === 'es' ? 'CV_Saul.pdf' : 'Resume.pdf',
        variant: 'pdf' as IconVariant,
        pos: { x: 28, y: bottomRow },
        action: () => window.open(primaryCv, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'about',
        label: content.ui.apps.about.desktopLabel,
        variant: 'folder' as IconVariant,
        pos: { x: 146, y: bottomRow },
        action: () => openApp('about'),
      },
      {
        id: 'projects',
        label: content.ui.apps.projects.desktopLabel,
        variant: 'folder' as IconVariant,
        pos: { x: colRightInner, y: 60 },
        action: () => openApp('projects'),
      },
      {
        id: 'experience',
        label: content.ui.apps.experience.desktopLabel,
        variant: 'folder' as IconVariant,
        pos: { x: colRight, y: 60 },
        action: () => openApp('experience'),
      },
      {
        id: 'services',
        label: content.ui.apps.services.desktopLabel,
        variant: 'folder' as IconVariant,
        pos: { x: colRightInner, y: 162 },
        action: () => openApp('services'),
      },
      {
        id: 'skills',
        label: content.ui.apps.skills.desktopLabel,
        variant: 'skills' as IconVariant,
        pos: { x: colRight, y: 162 },
        action: () => openApp('skills'),
      },
      {
        id: 'certificates',
        label: content.ui.apps.certificates.desktopLabel,
        variant: 'certificates' as IconVariant,
        pos: { x: colRightInner, y: 264 },
        action: () => openApp('certificates'),
      },
      {
        id: 'events',
        label: content.ui.apps.events.desktopLabel,
        variant: 'events' as IconVariant,
        pos: { x: colRight, y: 264 },
        action: () => openApp('events'),
      },
      {
        id: 'terminal',
        label: content.ui.apps.terminal.desktopLabel,
        variant: 'terminal' as IconVariant,
        pos: { x: colRightInner, y: 366 },
        action: () => openApp('terminal'),
      },
      {
        id: 'contact',
        label: content.ui.apps.contact.desktopLabel,
        variant: 'contact' as IconVariant,
        pos: { x: colRight, y: 366 },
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
  }, [content.ui.apps, locale, openApp, primaryCv]);

  const finderFolders: FinderFolderId[] = [
    'about',
    'projects',
    'skills',
    'certificates',
    'events',
  ];

  const standaloneApps: { id: AppId; noPadding?: boolean; render: () => JSX.Element }[] = [
    { id: 'experience', render: () => <ExperienceApp /> },
    { id: 'services', render: () => <ServicesApp /> },
    { id: 'terminal', noPadding: true, render: () => <TerminalApp /> },
    { id: 'contact', render: () => <ContactApp /> },
    { id: 'trash', render: () => <TrashApp /> },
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

      <TopBar visible={chromeVisible} onReplayIntro={handleReplayIntro} />

      <DesktopWidgets
        revealStage={revealStage}
        writeProgress={writeProgress}
        chromeVisible={chromeVisible}
      />

      {/* Free-draggable Desktop Icons (staggered like macOS / Inika Jhamvar) */}
      <div className="desktop-icons-free-layer">
        {desktopIcons.map((item, idx) => (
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

      {/* Compact Finder Folder Windows (click any file to open a larger separate window!) */}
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

      {/* Separate, larger floating File Viewer Windows (aboutme.md, IMG_Saul.png, Projects, Cert previews) */}
      {fileWindows.map((file) => (
        <FloatingFileWindowView key={file.id} file={file} />
      ))}

      {/* Standalone utility apps (Terminal, Contact, Trash) */}
      {standaloneApps.map(({ id, noPadding, render }) => (
        <Window key={id} id={id} title={content.ui.apps[id].title} noPadding={noPadding}>
          {render()}
        </Window>
      ))}

      <Dock visible={chromeVisible} />

      {showIntro && <MacBookScene onComplete={handleIntroComplete} />}
    </main>
  );
}

export default function App() {
  return (
    <PreferencesProvider>
      <WindowManagerProvider>
        <DesktopShell />
      </WindowManagerProvider>
    </PreferencesProvider>
  );
}
