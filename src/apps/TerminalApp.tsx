import { useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { usePreferences } from '../state/PreferencesContext';
import { useWindowManager } from '../state/WindowManagerContext';
import type { AppId } from '../types/portfolio';

const QA_REPORT_URL = 'https://meden2010.github.io/portafolio/';
const BASE_COMMANDS = ['help', 'whoami', 'ls', 'cat about', 'open ', 'theme ', 'lang ', 'report', 'contact', 'clear'];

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
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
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
    setCmdHistory((prev) => [...prev, raw]);
    setHistoryIndex(-1);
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
              '  report              Abrir reporte Playwright E2E en vivo',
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
              '  report              Open live Playwright E2E report',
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

    if (cmd === 'report' || cmd === 'qa') {
      window.open(QA_REPORT_URL, '_blank', 'noopener,noreferrer');
      pushLines(raw, [
        locale === 'es'
          ? `Abriendo reporte Playwright E2E: ${QA_REPORT_URL}`
          : `Opening Playwright E2E report: ${QA_REPORT_URL}`,
      ]);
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

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      if (cmdHistory.length === 0) return;
      e.preventDefault();
      const nextIdx = historyIndex < 0 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      if (historyIndex < 0) return;
      e.preventDefault();
      const nextIdx = historyIndex + 1;
      if (nextIdx >= cmdHistory.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      const current = input.toLowerCase();
      if (!current) return;
      let match: string | undefined;
      if (current.startsWith('open ')) {
        const prefix = current.slice(5);
        const candidates = [...VALID_APPS, 'guardian', 'grimoir', 'cv'];
        const found = candidates.find((c) => c.startsWith(prefix));
        if (found) match = `open ${found}`;
      } else {
        match = BASE_COMMANDS.find((c) => c.startsWith(current));
      }
      if (match) {
        e.preventDefault();
        setInput(match);
      }
    }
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
          onKeyDown={handleKeyDown}
          aria-label={locale === 'es' ? 'Entrada de comandos de terminal' : 'Terminal command input'}
          data-testid="terminal-input"
          autoFocus
        />
      </form>
    </div>
  );
}
