import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  Cpu,
  FileText,
  FolderKanban,
  Mail,
  TerminalSquare,
  Trash2,
  Wrench,
} from 'lucide-react';
import { isMobileViewport } from '../../utils/viewport';

export type IconVariant =
  | 'folder'
  | 'pdf'
  | 'projects'
  | 'experience'
  | 'services'
  | 'terminal'
  | 'skills'
  | 'certificates'
  | 'events'
  | 'contact'
  | 'trash';

interface DesktopIconProps {
  label: string;
  variant: IconVariant;
  visible: boolean;
  staggerIndex: number;
  initialPos?: { x: number; y: number };
  onClick: () => void;
  testId?: string;
}

function FolderSvg() {
  return (
    <svg width="50" height="42" viewBox="0 0 48 40" fill="none" aria-hidden="true">
      <path
        d="M4 8C4 5.79086 5.79086 4 8 4H18.3431C19.404 4 20.4214 4.42143 21.1716 5.17157L23.8284 7.82843C24.5786 8.57857 25.596 9 26.6569 9H40C42.2091 9 44 10.7909 44 13V32C44 34.2091 42.2091 36 40 36H8C5.79086 36 4 34.2091 4 32V8Z"
        fill="var(--folder-back)"
      />
      <rect x="4" y="12" width="40" height="24" rx="4.5" fill="var(--folder-front)" />
      <rect
        x="4.5"
        y="12.5"
        width="39"
        height="23"
        rx="4"
        stroke="rgba(255,255,255,0.28)"
      />
    </svg>
  );
}

function renderGraphic(variant: IconVariant) {
  switch (variant) {
    case 'folder':
      return <FolderSvg />;
    case 'pdf':
      return (
        <div
          style={{
            width: 38,
            height: 44,
            borderRadius: 7,
            background: '#fbfbfa',
            color: '#b91c1c',
            border: '1px solid rgba(0,0,0,0.14)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: 11,
            gap: 2,
          }}
        >
          <FileText size={17} />
          <span>PDF</span>
        </div>
      );
    case 'projects':
      return (
        <div
          style={{
            width: 44,
            height: 40,
            borderRadius: 10,
            background: 'var(--icon-tile-bg)',
            color: 'var(--accent)',
            border: '1px solid var(--border-glass)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <FolderKanban size={20} />
        </div>
      );
    case 'experience':
      return (
        <div
          style={{
            width: 44,
            height: 40,
            borderRadius: 10,
            background: 'var(--icon-tile-bg)',
            color: 'var(--accent)',
            border: '1px solid var(--border-glass)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Briefcase size={20} />
        </div>
      );
    case 'services':
      return (
        <div
          style={{
            width: 44,
            height: 40,
            borderRadius: 10,
            background: 'var(--icon-tile-bg)',
            color: 'var(--accent)',
            border: '1px solid var(--border-glass)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Wrench size={20} />
        </div>
      );
    case 'terminal':
      return (
        <div
          style={{
            width: 44,
            height: 40,
            borderRadius: 10,
            background: 'var(--terminal-bg)',
            color: 'var(--terminal-prompt)',
            border: '1px solid var(--border-glass)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <TerminalSquare size={22} />
        </div>
      );
    case 'skills':
      return (
        <div
          style={{
            width: 44,
            height: 40,
            borderRadius: 10,
            background: 'var(--icon-tile-bg)',
            color: 'var(--accent)',
            border: '1px solid var(--border-glass)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Cpu size={21} />
        </div>
      );
    case 'certificates':
      return (
        <div
          style={{
            width: 44,
            height: 40,
            borderRadius: 10,
            background: 'var(--icon-tile-bg)',
            color: 'var(--accent)',
            border: '1px solid var(--border-glass)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Award size={21} />
        </div>
      );
    case 'events':
      return (
        <div
          style={{
            width: 44,
            height: 40,
            borderRadius: 10,
            background: 'var(--icon-tile-bg)',
            color: 'var(--accent)',
            border: '1px solid var(--border-glass)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Calendar size={20} />
        </div>
      );
    case 'contact':
      return (
        <div
          style={{
            width: 44,
            height: 40,
            borderRadius: 10,
            background: 'var(--icon-tile-bg)',
            color: 'var(--accent)',
            border: '1px solid var(--border-glass)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Mail size={20} />
        </div>
      );
    case 'trash':
      return (
        <div
          style={{
            width: 42,
            height: 40,
            borderRadius: 10,
            background: 'var(--icon-tile-bg)',
            color: 'var(--text-secondary)',
            border: '1px solid var(--border-glass)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Trash2 size={20} />
        </div>
      );
  }
}

export function DesktopIcon({
  label,
  variant,
  visible,
  staggerIndex,
  initialPos,
  onClick,
  testId,
}: DesktopIconProps) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(initialPos ?? null);
  const [isDragging, setIsDragging] = useState(false);
  const userDraggedRef = useRef(false);
  const suppressClickRef = useRef(false);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    if (!initialPos) return;
    if (!userDraggedRef.current) {
      setPos(initialPos);
    } else if (typeof window !== 'undefined') {
      setPos((prev) =>
        prev
          ? {
              x: Math.max(10, Math.min(window.innerWidth - 114, prev.x)),
              y: Math.max(42, Math.min(window.innerHeight - 156, prev.y)),
            }
          : initialPos
      );
    }
  }, [initialPos]);

  const onPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (isMobileViewport() || !pos) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
      moved: false,
    };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (!dragRef.current.moved && Math.hypot(dx, dy) > 5) {
      dragRef.current.moved = true;
      userDraggedRef.current = true;
      setIsDragging(true);
    }
    if (dragRef.current.moved) {
      const nextX = Math.max(10, Math.min(window.innerWidth - 114, dragRef.current.origX + dx));
      const nextY = Math.max(42, Math.min(window.innerHeight - 156, dragRef.current.origY + dy));
      setPos({ x: nextX, y: nextY });
    }
  };

  const onPointerUp = () => {
    if (!dragRef.current) return;
    const wasDragged = dragRef.current.moved;
    dragRef.current = null;
    setIsDragging(false);
    if (wasDragged) {
      suppressClickRef.current = true;
    }
  };

  const clearDrag = () => {
    dragRef.current = null;
    setIsDragging(false);
  };

  const handleClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    onClick();
  };

  const style: CSSProperties = {
    '--stagger-delay': `${staggerIndex * 45}ms`,
    ...(pos
      ? {
          left: pos.x,
          top: pos.y,
        }
      : {}),
  } as CSSProperties;

  return (
    <button
      type="button"
      className={`desktop-icon-btn ${pos ? 'is-free-placed' : ''} ${visible ? '' : 'is-hidden'} ${isDragging ? 'is-dragging' : ''}`}
      style={style}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={clearDrag}
      onLostPointerCapture={clearDrag}
      onClick={handleClick}
      data-testid={testId}
    >
      <span className="desktop-icon-graphic">{renderGraphic(variant)}</span>
      <span className="desktop-icon-label">{label}</span>
    </button>
  );
}
