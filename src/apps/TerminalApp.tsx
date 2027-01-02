import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { usePreferences } from '../state/PreferencesContext';
import { useWindowManager } from '../state/WindowManagerContext';
import type { AppId } from '../types/portfolio';
import {
  EGG_KEYS,
  findEggKeyByCode,
  getSessionEggCode,
  isBugRoidsUnlocked,
  loadFoundEggKeys,
  saveFoundEggKeys,
} from '../utils/easterEgg';
import { isMobileViewport } from '../utils/viewport';

const EXPLORE_REQUIRED_APPS: AppId[] = [
  'about',
  'projects',
  'experience',
  'services',
  'skills',
  'certificates',
  'events',
  'terminal',
  'contact',
];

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
  const { openApp, visitedApps } = useWindowManager();
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const getBannerText = (lang: 'es' | 'en') =>
    lang === 'es'
      ? 'SDET-OS v2.6 — Saúl Sosa Salazar. Escribe "help" para ver los comandos.'
      : 'SDET-OS v2.6 — Saúl Sosa Salazar. Type "help" to list commands.';

  const [history, setHistory] = useState<TerminalLine[]>(() => [
    {
      type: 'output',
      text: getBannerText(locale),
    },
  ]);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setHistory((prev) => {
      if (prev.length === 1 && prev[0].type === 'output') {
        const nextBanner = getBannerText(locale);
        if (prev[0].text === nextBanner) return prev;
        return [{ type: 'output', text: nextBanner }];
      }
      return prev;
    });
  }, [locale]);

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

  const runCommand = (rawInput: string) => {
    const raw = rawInput.trim();
    if (!raw) return;
    setCmdHistory((prev) => [...prev, raw]);
    setHistoryIndex(-1);
    setInput('');

    const parts = raw.toLowerCase().split(/\s+/);
    const cmd = parts[0];
    const arg = parts[1];
    const args = parts.slice(1);

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    if (cmd === 'help') {
      const unlocked = isBugRoidsUnlocked();
      const base =
        locale === 'es'
          ? [
              'Comandos disponibles:',
              '  whoami              Mostrar resumen del perfil',
              '  ls                  Listar aplicaciones del escritorio',
              '  cat about           Leer biografía',
              '  open <app>          Abrir ventana (projects, guardian, grimoir, meden, certificates, events, about, experience, services, skills, contact)',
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
              '  open <app>          Open window (projects, guardian, grimoir, meden, certificates, events, about, experience, services, skills, contact)',
              '  theme <dark|light>  Switch OS theme',
              '  lang <es|en>        Switch OS language',
              '  report              Open live Playwright E2E report',
              '  contact             Show contact links',
              '  clear               Clear terminal output',
            ];
      if (unlocked) {
        base.push(
          locale === 'es'
            ? '  play                Ejecutar BUG-ROIDS (Easter Egg desbloqueado)'
            : '  play                Launch BUG-ROIDS (Easter Egg unlocked)'
        );
      }
      pushLines(raw, base);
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
      if (arg === '-a' || arg === '-la' || arg === '-al') {
        pushLines(raw, [
          '.   ..   .keys_hint',
          'about/   experience/   projects/   services/   skills/',
          'certificates/   events/   contact.mail   resume.pdf   trash/',
        ]);
      } else {
        pushLines(raw, [
          'about/   experience/   projects/   services/   skills/',
          'certificates/   events/   contact.mail   resume.pdf',
        ]);
      }
      return;
    }

    if (cmd === 'cat' && arg === '.keys_hint') {
      const exploredCount = EXPLORE_REQUIRED_APPS.filter((id) => visitedApps.includes(id)).length;
      const allExplored = exploredCount === EXPLORE_REQUIRED_APPS.length;
      const lines =
        locale === 'es'
          ? [
              '3 fragmentos ocultos desbloquean BUG-ROIDS:',
              '  1. Algo descartado en la Papelera.',
              '  2. La letra chica en Sobre mí.',
              allExplored
                ? `  3. Explorar 9/9 completado -> frag 3/3: ${getSessionEggCode('explore')}`
                : `  3. Explora todas las secciones (${exploredCount}/9 visitadas).`,
              'Luego usa: unlock <clave>',
            ]
          : [
              '3 hidden fragments unlock BUG-ROIDS:',
              '  1. Something discarded in the Trash.',
              '  2. The fine print in About Me.',
              allExplored
                ? `  3. Explore 9/9 completed -> frag 3/3: ${getSessionEggCode('explore')}`
                : `  3. Visit all portfolio sections (${exploredCount}/9 visited).`,
              'Then run: unlock <key>',
            ];
      pushLines(raw, lines);
      return;
    }

    if (cmd === 'unlock') {
      const current = new Set(loadFoundEggKeys());
      if (args.length === 0) {
        const lines = [
          locale === 'es'
            ? `Uso: unlock <clave> — Progreso: ${current.size}/${EGG_KEYS.length}`
            : `Usage: unlock <key> — Progress: ${current.size}/${EGG_KEYS.length}`,
        ];
        if (current.size < EGG_KEYS.length) {
          lines.push(
            locale === 'es'
              ? 'Pista: prueba "ls -a" y "cat .keys_hint".'
              : 'Hint: try "ls -a" and "cat .keys_hint".'
          );
        }
        pushLines(raw, lines);
        return;
      }

      const outputs: string[] = [];
      let newlyCompleted = false;
      for (const token of args) {
        const match = findEggKeyByCode(token);
        if (!match) {
          outputs.push(
            locale === 'es'
              ? `✗ Clave inválida: ${token.toUpperCase()}`
              : `✗ Invalid key: ${token.toUpperCase()}`
          );
          continue;
        }
        if (current.has(match.id)) {
          outputs.push(
            locale === 'es'
              ? `• ${match.code} ya estaba registrada (${match.label.es}).`
              : `• ${match.code} already registered (${match.label.en}).`
          );
        } else {
          current.add(match.id);
          outputs.push(
            locale === 'es'
              ? `✓ Fragmento aceptado: ${match.code} (${match.label.es}) [${current.size}/${EGG_KEYS.length}]`
              : `✓ Fragment accepted: ${match.code} (${match.label.en}) [${current.size}/${EGG_KEYS.length}]`
          );
          if (current.size === EGG_KEYS.length) {
            newlyCompleted = true;
          }
        }
      }

      const nextList = Array.from(current);
      saveFoundEggKeys(nextList);

      if (newlyCompleted) {
        outputs.push(
          locale === 'es'
            ? '★ ¡Todos los fragmentos reunidos! Desbloqueando BUG-ROIDS...'
            : '★ All fragments collected! Unlocking BUG-ROIDS...'
        );
        openApp('bugroids');
      } else if (nextList.length < EGG_KEYS.length) {
        const remaining = EGG_KEYS.find((k) => !current.has(k.id));
        if (remaining) {
          outputs.push(
            locale === 'es'
              ? `Faltan ${EGG_KEYS.length - nextList.length}: ${remaining.hint.es}`
              : `${EGG_KEYS.length - nextList.length} left: ${remaining.hint.en}`
          );
        }
      } else {
        outputs.push(
          locale === 'es'
            ? 'BUG-ROIDS ya está desbloqueado. Escribe "play" para jugar.'
            : 'BUG-ROIDS is already unlocked. Type "play" to launch.'
        );
      }
      pushLines(raw, outputs);
      return;
    }

    if (cmd === 'play' || cmd === 'asteroids' || cmd === 'bugroids') {
      if (!isBugRoidsUnlocked()) {
        const found = loadFoundEggKeys().length;
        pushLines(
          raw,
          locale === 'es'
            ? [
                `Acceso denegado [${found}/${EGG_KEYS.length} claves].`,
                'Usa "unlock <clave>" o explora con "ls -a".',
              ]
            : [
                `Access denied [${found}/${EGG_KEYS.length} keys].`,
                'Use "unlock <key>" or inspect with "ls -a".',
              ]
        );
        return;
      }
      openApp('bugroids');
      pushLines(raw, [
        locale === 'es' ? 'Iniciando BUG-ROIDS...' : 'Launching BUG-ROIDS...',
      ]);
      return;
    }

    if (cmd === 'cat') {
      if (arg === 'about' || arg === 'about.md') {
        pushLines(raw, content.profile.aboutParagraphs);
        return;
      }
      pushLines(raw, [
        locale === 'es'
          ? 'Uso: cat about (o cat .keys_hint)'
          : 'Usage: cat about (or cat .keys_hint)',
      ]);
      return;
    }

    if (cmd === 'open') {
      if (arg === 'guardian' || arg === 'grimoir' || arg === 'meden') {
        openApp('projects', { projectId: arg });
        pushLines(raw, [
          locale === 'es'
            ? `Abriendo Proyectos → ${arg}...`
            : `Opening Projects → ${arg}...`,
        ]);
        return;
      }
      if (arg === 'cv' || arg === 'resume') {
        const url =
          locale === 'es' ? content.profile.cvFiles.modern_es : content.profile.cvFiles.modern_en;
        const win = window.open(url, '_blank');
        if (win) win.opener = null;
        pushLines(raw, [
          win
            ? locale === 'es'
              ? `Abriendo ${url}...`
              : `Opening ${url}...`
            : locale === 'es'
              ? `Ventana emergente bloqueada por el navegador. Abre manualmente: ${url}`
              : `Popup blocked by browser. Open manually: ${url}`,
        ]);
        return;
      }
      if (arg && VALID_APPS.includes(arg as AppId)) {
        openApp(arg as AppId);
        pushLines(raw, [
          locale === 'es' ? `Abriendo ${arg}...` : `Opening ${arg}...`,
        ]);
        return;
      }
      pushLines(raw, [
        locale === 'es'
          ? `Uso: open <${VALID_APPS.join('|')}|guardian|grimoir|meden>`
          : `Usage: open <${VALID_APPS.join('|')}|guardian|grimoir|meden>`,
      ]);
      return;
    }

    if (cmd === 'theme') {
      if (arg === 'dark' || arg === 'light') {
        setTheme(arg);
        pushLines(raw, [
          locale === 'es'
            ? `Tema cambiado a ${arg === 'dark' ? 'oscuro' : 'claro'}.`
            : `Theme switched to ${arg}.`,
        ]);
        return;
      }
      pushLines(raw, [
        locale === 'es' ? 'Uso: theme <dark|light>' : 'Usage: theme <dark|light>',
      ]);
      return;
    }

    if (cmd === 'lang') {
      if (arg === 'es' || arg === 'en') {
        setLocale(arg);
        pushLines(raw, [
          arg === 'es' ? 'Idioma cambiado a ES.' : 'Language switched to EN.',
        ]);
        return;
      }
      pushLines(raw, [
        locale === 'es' ? 'Uso: lang <es|en>' : 'Usage: lang <es|en>',
      ]);
      return;
    }

    if (cmd === 'report' || cmd === 'qa') {
      const win = window.open(QA_REPORT_URL, '_blank');
      if (win) win.opener = null;
      pushLines(raw, [
        win
          ? locale === 'es'
            ? `Abriendo reporte Playwright E2E: ${QA_REPORT_URL}`
            : `Opening Playwright E2E report: ${QA_REPORT_URL}`
          : locale === 'es'
            ? `Ventana emergente bloqueada por el navegador. Abre manualmente: ${QA_REPORT_URL}`
            : `Popup blocked by browser. Open manually: ${QA_REPORT_URL}`,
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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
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
        const candidates = [...VALID_APPS, 'guardian', 'grimoir', 'meden', 'cv'];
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
        inputRef.current?.focus();
      }}
    >
      <div role="log" aria-live="polite" aria-relevant="additions">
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
      </div>

      <form onSubmit={handleSubmit} className="terminal-input-row">
        <span className="terminal-prompt">saul@sdet-os:~$</span>
        <input
          ref={inputRef}
          type="text"
          className="terminal-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label={locale === 'es' ? 'Entrada de comandos de terminal' : 'Terminal command input'}
          data-testid="terminal-input"
          autoFocus={!isMobileViewport()}
        />
      </form>

      <div
        className="terminal-quick-bar"
        aria-label={locale === 'es' ? 'Comandos rápidos' : 'Quick commands'}
        onClick={(e) => e.stopPropagation()}
      >
        {['whoami', 'open projects', 'report', 'contact', 'help'].map((quickCmd) => (
          <button
            key={quickCmd}
            type="button"
            className="terminal-quick-chip"
            onClick={() => {
              runCommand(quickCmd);
              inputRef.current?.focus();
            }}
          >
            {quickCmd}
          </button>
        ))}
        <span className="kbd-hint" aria-hidden="true">
          Tab
        </span>
      </div>
    </div>
  );
}
