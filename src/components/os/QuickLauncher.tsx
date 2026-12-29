import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  Cpu,
  FileText,
  FolderKanban,
  Languages,
  LayoutGrid,
  Mail,
  Moon,
  Search,
  Sun,
  TerminalSquare,
  Trash2,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { usePreferences } from '../../state/PreferencesContext';
import { useWindowManager } from '../../state/WindowManagerContext';
import type { AppId } from '../../types/portfolio';

interface QuickLauncherProps {
  open: boolean;
  onClose: () => void;
  onOpenCvModal: () => void;
}

interface QuickAction {
  id: string;
  label: string;
  hint: string;
  statusBadge?: { label: string; kind: 'open' | 'minimized' };
  icon: typeof User;
  run: () => void;
}

export function QuickLauncher({ open, onClose, onOpenCvModal }: QuickLauncherProps) {
  const { content, locale, theme, toggleTheme, toggleLocale } = usePreferences();
  const { windows, openApp, resetWindowLayouts } = useWindowManager();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setQuery('');
      setActiveIdx(0);
      dialog.showModal();
      window.requestAnimationFrame(() => inputRef.current?.focus());
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const actions = useMemo<QuickAction[]>(() => {
    const appEntries: { id: AppId; icon: typeof User }[] = [
      { id: 'about', icon: User },
      { id: 'projects', icon: FolderKanban },
      { id: 'experience', icon: Briefcase },
      { id: 'services', icon: Wrench },
      { id: 'skills', icon: Cpu },
      { id: 'certificates', icon: Award },
      { id: 'events', icon: Calendar },
      { id: 'terminal', icon: TerminalSquare },
      { id: 'contact', icon: Mail },
      { id: 'trash', icon: Trash2 },
    ];

    return [
      ...appEntries.map(({ id, icon }) => {
        const win = windows[id];
        const statusBadge: QuickAction['statusBadge'] =
          win?.isOpen && win.isMinimized
            ? { label: locale === 'es' ? 'Minimizada' : 'Minimized', kind: 'minimized' }
            : win?.isOpen
              ? { label: locale === 'es' ? 'Abierta' : 'Open', kind: 'open' }
              : undefined;
        return {
          id: `app-${id}`,
          label: content.ui.apps[id].desktopLabel,
          hint: content.ui.apps[id].title,
          statusBadge,
          icon,
          run: () => openApp(id, { locale }),
        };
      }),
      {
        id: 'cv-modal',
        label: locale === 'es' ? 'Descargar CV (4 versiones)' : 'Download Resume (4 versions)',
        hint: 'ATS & Modern · ES / EN',
        icon: FileText,
        run: onOpenCvModal,
      },
      {
        id: 'reset-windows',
        label: locale === 'es' ? 'Restablecer diseño de ventanas' : 'Reset window layout',
        hint: locale === 'es' ? 'Organizar y restaurar posiciones' : 'Arrange & restore positions',
        icon: LayoutGrid,
        run: resetWindowLayouts,
      },
      {
        id: 'toggle-theme',
        label:
          theme === 'dark'
            ? locale === 'es'
              ? 'Cambiar a tema claro'
              : 'Switch to light theme'
            : locale === 'es'
              ? 'Cambiar a tema oscuro'
              : 'Switch to dark theme',
        hint:
          theme === 'dark'
            ? locale === 'es'
              ? 'Claro'
              : 'Light'
            : locale === 'es'
              ? 'Oscuro'
              : 'Dark',
        icon: theme === 'dark' ? Sun : Moon,
        run: toggleTheme,
      },
      {
        id: 'toggle-locale',
        label: locale === 'es' ? 'Switch language to English (EN)' : 'Cambiar idioma a Español (ES)',
        hint: locale === 'es' ? 'EN' : 'ES',
        icon: Languages,
        run: toggleLocale,
      },
    ];
  }, [content.ui.apps, locale, onOpenCvModal, openApp, resetWindowLayouts, theme, toggleLocale, toggleTheme, windows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const safeActiveIdx = filtered.length > 0 ? Math.min(activeIdx, filtered.length - 1) : -1;
  const activeOptionId = safeActiveIdx >= 0 ? `quick-opt-${filtered[safeActiveIdx].id}` : undefined;

  useEffect(() => {
    if (!open || !activeOptionId) return;
    document.getElementById(activeOptionId)?.scrollIntoView({ block: 'nearest' });
  }, [open, activeOptionId]);

  const execute = (action: QuickAction) => {
    dialogRef.current?.close();
    action.run();
  };

  return (
    <dialog
      ref={dialogRef}
      className="quick-launcher-dialog"
      aria-label={locale === 'es' ? 'Lanzador rápido y atajos' : 'Quick launcher & shortcuts'}
      data-testid="quick-launcher"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          dialogRef.current?.close();
        }
      }}
    >
      <div className="quick-launcher-header">
        <Search size={15} aria-hidden="true" style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="quick-launcher-listbox"
          aria-autocomplete="list"
          aria-activedescendant={activeOptionId}
          className="quick-launcher-input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIdx(0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' && filtered.length > 0) {
              e.preventDefault();
              setActiveIdx((prev) => (prev + 1) % filtered.length);
            } else if (e.key === 'ArrowUp' && filtered.length > 0) {
              e.preventDefault();
              setActiveIdx((prev) => (prev - 1 + filtered.length) % filtered.length);
            } else if (e.key === 'Enter' && filtered.length > 0) {
              e.preventDefault();
              execute(filtered[Math.min(activeIdx, filtered.length - 1)]);
            }
          }}
          placeholder={
            locale === 'es'
              ? 'Ir a una app, abrir CV o cambiar tema…'
              : 'Jump to an app, open resume, or switch theme…'
          }
          aria-label={locale === 'es' ? 'Buscar comando o aplicación' : 'Search command or app'}
        />
        <button
          type="button"
          className="action-btn touch-icon-btn"
          aria-label={locale === 'es' ? 'Cerrar lanzador rápido' : 'Close quick launcher'}
          onClick={() => dialogRef.current?.close()}
        >
          <X size={14} aria-hidden="true" />
        </button>
      </div>

      <div
        id="quick-launcher-listbox"
        className="quick-launcher-list"
        role="listbox"
        aria-label={locale === 'es' ? 'Acciones rápidas' : 'Quick actions'}
      >
        {filtered.length > 0 ? (
          filtered.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = idx === safeActiveIdx;
            return (
              <button
                key={item.id}
                id={`quick-opt-${item.id}`}
                type="button"
                role="option"
                aria-selected={isSelected}
                className={`quick-launcher-item ${isSelected ? 'is-selected' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => execute(item)}
              >
                <span className="quick-launcher-item-main">
                  <Icon size={15} aria-hidden="true" />
                  <span>{item.label}</span>
                  {item.statusBadge && (
                    <span
                      className={`quick-launcher-status is-${item.statusBadge.kind}`}
                    >
                      {item.statusBadge.label}
                    </span>
                  )}
                </span>
                <span className="quick-launcher-item-hint">{item.hint}</span>
              </button>
            );
          })
        ) : (
          <p className="quick-launcher-empty">
            {locale === 'es'
              ? 'Sin coincidencias. Prueba "proyectos", "CV" o "terminal".'
              : 'No matches. Try "projects", "resume", or "terminal".'}
          </p>
        )}
      </div>

      <div className="quick-launcher-footer">
        <span>
          <span className="kbd-hint">↑↓</span> {locale === 'es' ? 'Navegar' : 'Navigate'}
        </span>
        <span>
          <span className="kbd-hint">Enter</span> {locale === 'es' ? 'Abrir' : 'Open'}
        </span>
        <span>
          <span className="kbd-hint">Esc</span> {locale === 'es' ? 'Cerrar' : 'Close'}
        </span>
        <span>
          <span className="kbd-hint">← →</span> {locale === 'es' ? 'Certificados' : 'Certificates'}
        </span>
        <span>
          <span className="kbd-hint">Tab</span> {locale === 'es' ? 'Terminal' : 'Terminal'}
        </span>
      </div>
    </dialog>
  );
}
