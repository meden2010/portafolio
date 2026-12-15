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
  const { windows, closeApp, minimizeApp, toggleMaximizeApp, focusApp, moveApp, resizeApp } =
    useWindowManager();
  const win = windows[id];

  const dragState = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const resizeState = useRef<{
    dir: 'se' | 'e' | 's';
    startX: number;
    startY: number;
    origW: number;
    origH: number;
  } | null>(null);

  if (!win.isOpen || win.isMinimized) {
    return null;
  }

  const onHeaderPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    focusApp(id);
    if (window.innerWidth < 768) return;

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

  const startResize = (dir: 'se' | 'e' | 's') => (e: ReactPointerEvent<HTMLDivElement>) => {
    if (window.innerWidth < 768) return;
    e.stopPropagation();
    focusApp(id);
    e.currentTarget.setPointerCapture(e.pointerId);
    resizeState.current = {
      dir,
      startX: e.clientX,
      startY: e.clientY,
      origW: win.size.width,
      origH: win.size.height,
    };
  };

  const onResizeMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!resizeState.current) return;
    const { dir, startX, startY, origW, origH } = resizeState.current;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const maxW = window.innerWidth - win.position.x - 10;
    const maxH = window.innerHeight - win.position.y - 84;
    const nextW =
      dir === 's' ? origW : Math.max(400, Math.min(maxW, origW + dx));
    const nextH =
      dir === 'e' ? origH : Math.max(300, Math.min(maxH, origH + dy));
    resizeApp(id, { width: nextW, height: nextH });
  };

  const onResizeUp = () => {
    resizeState.current = null;
  };

  return (
    <section
      role="dialog"
      aria-label={title}
      data-testid={`window-${id}`}
      className={`os-window ${win.isMinimizing ? 'is-minimizing' : ''}`}
      style={{
        left: win.position.x,
        top: win.position.y,
        width: win.size.width,
        height: win.size.height,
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
            data-testid={`minimize-${id}`}
            onClick={() => minimizeApp(id)}
          />
          <button
            type="button"
            className="traffic-btn traffic-maximize"
            aria-label={`Toggle expand ${title}`}
            data-testid={`maximize-${id}`}
            onClick={() => toggleMaximizeApp(id)}
          />
        </div>

        <span className="window-title">{title}</span>

        <span style={{ width: 52 }} aria-hidden="true" />
      </div>

      <div className={`window-body ${noPadding ? 'no-padding' : ''}`}>{children}</div>

      {/* Interactive Resize Handles (Right, Bottom, Bottom-Right corner) */}
      <div
        className="window-resize-e"
        onPointerDown={startResize('e')}
        onPointerMove={onResizeMove}
        onPointerUp={onResizeUp}
      />
      <div
        className="window-resize-s"
        onPointerDown={startResize('s')}
        onPointerMove={onResizeMove}
        onPointerUp={onResizeUp}
      />
      <div
        className="window-resize-se"
        data-testid={`resize-${id}`}
        onPointerDown={startResize('se')}
        onPointerMove={onResizeMove}
        onPointerUp={onResizeUp}
      />
    </section>
  );
}
