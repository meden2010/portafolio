import type { CSSProperties } from 'react';
import { Award, Calendar, Cpu, FileText, Mail, TerminalSquare, Trash2 } from 'lucide-react';

export type IconVariant =
  | 'folder'
  | 'pdf'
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
  onClick: () => void;
  testId?: string;
}

function FolderSvg() {
  return (
    <svg width="48" height="40" viewBox="0 0 48 40" fill="none" aria-hidden="true">
      <path
        d="M4 8C4 5.79086 5.79086 4 8 4H18.3431C19.404 4 20.4214 4.42143 21.1716 5.17157L23.8284 7.82843C24.5786 8.57857 25.596 9 26.6569 9H40C42.2091 9 44 10.7909 44 13V32C44 34.2091 42.2091 36 40 36H8C5.79086 36 4 34.2091 4 32V8Z"
        fill="var(--folder-back)"
      />
      <rect
        x="4"
        y="12"
        width="40"
        height="24"
        rx="4.5"
        fill="var(--folder-front)"
      />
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
            fontSize: 9,
            gap: 2,
          }}
        >
          <FileText size={17} />
          <span>PDF</span>
        </div>
      );
    case 'terminal':
      return (
        <div
          style={{
            width: 44,
            height: 40,
            borderRadius: 10,
            background: '#12101b',
            color: '#c49bff',
            border: '1px solid rgba(255,255,255,0.2)',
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
            background: 'var(--window-header-bg)',
            color: 'var(--accent)',
            border: '1px solid var(--border-glass)',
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
            background: 'var(--window-header-bg)',
            color: 'var(--accent)',
            border: '1px solid var(--border-glass)',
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
            background: 'var(--window-header-bg)',
            color: 'var(--accent)',
            border: '1px solid var(--border-glass)',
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
            background: 'var(--window-header-bg)',
            color: 'var(--accent)',
            border: '1px solid var(--border-glass)',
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
            background: 'rgba(130, 136, 148, 0.28)',
            color: 'var(--icon-label-text)',
            border: '1px solid var(--border-glass)',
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
  onClick,
  testId,
}: DesktopIconProps) {
  const style = {
    '--stagger-delay': `${staggerIndex * 45}ms`,
  } as CSSProperties;

  return (
    <button
      type="button"
      className={`desktop-icon-btn ${visible ? '' : 'is-hidden'}`}
      style={style}
      onClick={onClick}
      data-testid={testId}
    >
      <span className="desktop-icon-graphic">{renderGraphic(variant)}</span>
      <span className="desktop-icon-label">{label}</span>
    </button>
  );
}
