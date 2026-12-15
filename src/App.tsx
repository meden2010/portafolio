import { useCallback, useEffect, useState } from 'react';
import { AboutApp } from './apps/AboutApp';
import { CertificatesApp } from './apps/CertificatesApp';
import { ContactApp } from './apps/ContactApp';
import { EventsApp } from './apps/EventsApp';
import { ExperienceApp } from './apps/ExperienceApp';
import { ProjectsApp } from './apps/ProjectsApp';
import { ServicesApp } from './apps/ServicesApp';
import { SystemMonitorApp } from './apps/SystemMonitorApp';
import { TerminalApp } from './apps/TerminalApp';
import { TrashApp } from './apps/TrashApp';
import { MacBookScene } from './components/3d/MacBookScene';
import { DesktopIcon, type IconVariant } from './components/os/DesktopIcon';
import { DesktopWidgets } from './components/os/DesktopWidgets';
import { Dock } from './components/os/Dock';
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
  const { content, locale } = usePreferences();
  const { openApp } = useWindowManager();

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
    const writeDuration = 1250;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / writeDuration) * 100);
      setWriteProgress(pct);
      if (pct < 100) {
        window.requestAnimationFrame(tick);
      } else {
        // Settle Liquid Glass into theme-contrast ink & stagger desktop folders/chrome simultaneously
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

  const rightColumnIcons: {
    id: string;
    label: string;
    variant: IconVariant;
    action: () => void;
  }[] = [
    {
      id: 'projects',
      label: content.ui.apps.projects.desktopLabel,
      variant: 'folder',
      action: () => openApp('projects'),
    },
    {
      id: 'experience',
      label: content.ui.apps.experience.desktopLabel,
      variant: 'folder',
      action: () => openApp('experience'),
    },
    {
      id: 'services',
      label: content.ui.apps.services.desktopLabel,
      variant: 'folder',
      action: () => openApp('services'),
    },
    {
      id: 'skills',
      label: content.ui.apps.skills.desktopLabel,
      variant: 'skills',
      action: () => openApp('skills'),
    },
    {
      id: 'certificates',
      label: content.ui.apps.certificates.desktopLabel,
      variant: 'certificates',
      action: () => openApp('certificates'),
    },
    {
      id: 'events',
      label: content.ui.apps.events.desktopLabel,
      variant: 'events',
      action: () => openApp('events'),
    },
    {
      id: 'terminal',
      label: content.ui.apps.terminal.desktopLabel,
      variant: 'terminal',
      action: () => openApp('terminal'),
    },
    {
      id: 'contact',
      label: content.ui.apps.contact.desktopLabel,
      variant: 'contact',
      action: () => openApp('contact'),
    },
  ];

  const appComponents: { id: AppId; noPadding?: boolean; render: () => JSX.Element }[] = [
    { id: 'about', render: () => <AboutApp /> },
    { id: 'experience', render: () => <ExperienceApp /> },
    { id: 'projects', noPadding: true, render: () => <ProjectsApp /> },
    { id: 'services', render: () => <ServicesApp /> },
    { id: 'skills', render: () => <SystemMonitorApp /> },
    { id: 'certificates', render: () => <CertificatesApp /> },
    { id: 'events', render: () => <EventsApp /> },
    { id: 'terminal', noPadding: true, render: () => <TerminalApp /> },
    { id: 'contact', render: () => <ContactApp /> },
    { id: 'trash', render: () => <TrashApp /> },
  ];

  return (
    <main className="os-root" data-testid="os-desktop">
      <div className="os-backdrop-vignette" aria-hidden="true" />

      <TopBar visible={chromeVisible} onReplayIntro={handleReplayIntro} />

      <DesktopWidgets
        revealStage={revealStage}
        writeProgress={writeProgress}
        chromeVisible={chromeVisible}
      />

      {/* Bottom-left quick icons (like Inika Jhamvar reference: Resume.pdf + About Me) */}
      <div className="desktop-icons-left-bottom">
        <DesktopIcon
          label={locale === 'es' ? 'CV_Saul.pdf' : 'Resume.pdf'}
          variant="pdf"
          visible={chromeVisible}
          staggerIndex={0}
          testId="desktop-icon-resume"
          onClick={() => window.open(primaryCv, '_blank', 'noopener,noreferrer')}
        />
        <DesktopIcon
          label={content.ui.apps.about.desktopLabel}
          variant="folder"
          visible={chromeVisible}
          staggerIndex={1}
          testId="desktop-icon-about"
          onClick={() => openApp('about')}
        />
      </div>

      {/* Right-side desktop folders & apps + Trash */}
      <div className="desktop-icons-column">
        {rightColumnIcons.map((item, idx) => (
          <DesktopIcon
            key={item.id}
            label={item.label}
            variant={item.variant}
            visible={chromeVisible}
            staggerIndex={idx + 2}
            testId={`desktop-icon-${item.id}`}
            onClick={item.action}
          />
        ))}
        <DesktopIcon
          label={content.ui.apps.trash.desktopLabel}
          variant="trash"
          visible={chromeVisible}
          staggerIndex={rightColumnIcons.length + 2}
          testId="desktop-icon-trash"
          onClick={() => openApp('trash')}
        />
      </div>

      {/* Window Manager Layer */}
      {appComponents.map(({ id, noPadding, render }) => (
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
