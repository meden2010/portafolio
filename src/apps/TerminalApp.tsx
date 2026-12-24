import { useRef, useState, type FormEvent } from 'react';
import { usePreferences } from '../state/PreferencesContext';
import { useWindowManager } from '../state/WindowManagerContext';
import type { AppId } from '../types/portfolio';

interface TerminalLine {
  type: 'input' | 'output';
  text: string;
}

const VALID_APPS: AppId[] = [
  'about',
  'experience',
  'projects',
  'services',
  'skills',
  'certificates',
  'events',
  'contact',
  'trash',
];

export function TerminalApp() {
  const { content, locale, setLocale, setTheme } = usePreferences();
  const { openApp, openFileWindow } = useWindowManager();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>(() => [
    {
      type: 'output',
      text:
        locale === 'es'
          ? 'SDET-OS v2.6 — Saúl Sosa Salazar. Escribe "help" para ver los comandos.'
          : 'SDET-OS v2.6 — Saúl Sosa Salazar. Type "help" to list commands.',
    },
  ]);
  const containerRef = useRef<HTMLDivElement>(null);

  const pushLines = (cmd: string, outputs: string[]) => {
    setHistory((prev) => [
      ...prev,
      { type: 'input', text: cmd },
      ...outputs.map((text) => ({ type: 'output' as const, text })),
    ]);
    window.requestAnimationFrame(() => {
      if (containerRef.current) {
        containerRef.current.scrollTop = containerRef.current.scrollHeight;
      }
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;
    setInput('');

    const parts = raw.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1];

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    if (cmd === 'help') {
      pushLines(
        raw,
        locale === 'es'
          ? [
              'Comandos disponibles:',
              '  whoami              Mostrar resumen del perfil',
              '  ls                  Listar aplicaciones del escritorio',
              '  cat about           Leer biografía',
              '  open <app>          Abrir ventana (projects, guardian, grimoir, certificates, events, about, experience, services, skills, contact)',
              '  theme <dark|light>  Cambiar tema del sistema',
              '  lang <es|en>        Cambiar idioma (ES/EN)',
              '  contact             Mostrar enlaces de contacto',
              '  clear               Limpiar terminal',
            ]
          : [
              'Available commands:',
              '  whoami              Print profile summary',
              '  ls                  List desktop applications',
              '  cat about           Read bio summary',
              '  open <app>          Open window (projects, guardian, grimoir, certificates, events, about, experience, services, skills, contact)',
              '  theme <dark|light>  Switch OS theme',
              '  lang <es|en>        Switch OS language',
              '  contact             Show contact links',
              '  clear               Clear terminal output',
            ]
      );
      return;
    }

    if (cmd === 'whoami') {
      const lines = [
        `${content.profile.name} (@${content.profile.handle})`,
        `${content.profile.role} — ${content.profile.location}`,
      ];
      if (content.profile.tagline) {
        lines.push(`"${content.profile.tagline}"`);
      }
      pushLines(raw, lines);
      return;
    }

    if (cmd === 'ls') {
      pushLines(raw, [
        'about/   experience/   projects/   services/   skills/',
        'certificates/   events/   contact.mail   resume.pdf',
      ]);
      return;
    }

    if (cmd === 'cat' && (arg === 'about' || arg === 'about.md')) {
      pushLines(raw, content.profile.aboutParagraphs);
      return;
    }

    if (cmd === 'open') {
      if (arg === 'guardian' || arg === 'grimoir') {
        openApp('projects', { projectId: arg });
        openFileWindow({
          id: arg,
          title: `${arg === 'guardian' ? 'Guardian' : 'Grimoir'}.app`,
          kind: 'project',
          refId: arg,
        });
        pushLines(raw, [`Opening Projects → ${arg}...`]);
        return;
      }
      if (arg === 'cv' || arg === 'resume') {
        const url =
          locale === 'es' ? content.profile.cvFiles.modern_es : content.profile.cvFiles.modern_en;
        window.open(url, '_blank', 'noopener,noreferrer');
        pushLines(raw, [`Opening ${url}...`]);
        return;
      }
      if (arg && VALID_APPS.includes(arg as AppId)) {
        openApp(arg as AppId);
        pushLines(raw, [`Opening ${arg}...`]);
        return;
      }
      pushLines(raw, [`Usage: open <${VALID_APPS.join('|')}|guardian|grimoir>`]);
      return;
    }

    if (cmd === 'theme' && (arg === 'dark' || arg === 'light')) {
      setTheme(arg);
      pushLines(raw, [`Theme switched to ${arg}.`]);
      return;
    }

    if (cmd === 'lang' && (arg === 'es' || arg === 'en')) {
      setLocale(arg);
      pushLines(raw, [`Language switched to ${arg.toUpperCase()}.`]);
      return;
    }

    if (cmd === 'contact') {
      openApp('contact');
      pushLines(raw, [
        `Email:    ${content.profile.email}`,
        `LinkedIn: ${content.profile.linkedin}`,
        `GitHub:   ${content.profile.github}`,
      ]);
      return;
    }

    pushLines(raw, [
      locale === 'es'
        ? `Comando no encontrado: ${cmd}. Escribe "help" para ver los comandos disponibles.`
        : `Command not found: ${cmd}. Type "help" for available commands.`,
    ]);
  };

  return (
    <div
      ref={containerRef}
      className="terminal-shell"
      data-testid="terminal-shell"
      onClick={() => {
        const el = containerRef.current?.querySelector('input');
        el?.focus();
      }}
    >
      {history.map((line, idx) =>
        line.type === 'input' ? (
          <div key={idx}>
            <span className="terminal-prompt">saul@sdet-os:~$</span> {line.text}
          </div>
        ) : (
          <div key={idx} style={{ color: 'var(--terminal-muted)', whiteSpace: 'pre-wrap' }}>
            {line.text}
          </div>
        )
      )}

      <form onSubmit={handleSubmit} className="terminal-input-row">
        <span className="terminal-prompt">saul@sdet-os:~$</span>
        <input
          type="text"
          className="terminal-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label={locale === 'es' ? 'Entrada de comandos de terminal' : 'Terminal command input'}
          data-testid="terminal-input"
          autoFocus
        />
      </form>
    </div>
  );
}
