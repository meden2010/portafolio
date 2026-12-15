import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';
import { useWindowManager } from '../../state/WindowManagerContext';
import type { AppId } from '../../types/portfolio';

interface WindowProps {
  id: AppId;
  title: string;
  noPadding?: boolean;
  children: ReactNode;
}

export function Window({ id, title, noPadding = false, children }: WindowProps) {
  const { windows, closeApp, minimizeApp, toggleMaximizeApp, focusApp, moveApp } =
    useWindowManager();
  const win = windows[id];
  const dragState = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  if (!win.isOpen || win.isMinimized) {
    return null;
  }

  const onHeaderPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    focusApp(id);
    if (win.isMaximized || window.innerWidth < 768) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.position.x,
      origY: win.position.y,
    };
  };

  const onHeaderPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragState.current) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    const nextX = Math.max(8, Math.min(window.innerWidth - 180, dragState.current.origX + dx));
    const nextY = Math.max(38, Math.min(window.innerHeight - 120, dragState.current.origY + dy));
    moveApp(id, { x: nextX, y: nextY });
  };

  const onHeaderPointerUp = () => {
    dragState.current = null;
  };

  return (
    <section
      role="dialog"
      aria-label={title}
      data-testid={`window-${id}`}
      className={`os-window ${win.isMaximized ? 'is-maximized' : ''}`}
      style={{
        left: win.position.x,
        top: win.position.y,
        width: Math.min(win.size.width, typeof window !== 'undefined' ? window.innerWidth - 24 : win.size.width),
        height: Math.min(win.size.height, typeof window !== 'undefined' ? window.innerHeight - 126 : win.size.height),
        zIndex: win.zIndex,
      }}
      onPointerDown={() => focusApp(id)}
    >
      <div
        className="window-titlebar"
        onPointerDown={onHeaderPointerDown}
        onPointerMove={onHeaderPointerMove}
        onPointerUp={onHeaderPointerUp}
        onDoubleClick={() => toggleMaximizeApp(id)}
      >
        <div className="traffic-lights">
          <button
            type="button"
            className="traffic-btn traffic-close"
            aria-label={`Close ${title}`}
            data-testid={`close-${id}`}
            onClick={() => closeApp(id)}
          />
          <button
            type="button"
            className="traffic-btn traffic-minimize"
            aria-label={`Minimize ${title}`}
            onClick={() => minimizeApp(id)}
          />
          <button
            type="button"
            className="traffic-btn traffic-maximize"
            aria-label={`Maximize ${title}`}
            onClick={() => toggleMaximizeApp(id)}
          />
        </div>

        <span className="window-title">{title}</span>

        <span style={{ width: 52 }} aria-hidden="true" />
      </div>

      <div className={`window-body ${noPadding ? 'no-padding' : ''}`}>{children}</div>
    </section>
  );
}
