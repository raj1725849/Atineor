'use client';
import { useEffect, useState } from 'react';

export interface CursorState {
  x: number;
  y: number;
  hovering: boolean;
  dragText: string | null;
}

export function useCursor() {
  const [cursor, setCursor] = useState<CursorState>({ x: -100, y: -100, hovering: false, dragText: null });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setCursor(prev => ({ ...prev, x: e.clientX, y: e.clientY }));
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverable = target.closest('a, button, [data-hoverable="true"]');
      const listContainer = target.closest('[data-cursor-drag="true"]');

      setCursor(prev => ({
        ...prev,
        hovering: !!hoverable,
        dragText: listContainer ? (listContainer.getAttribute('data-cursor-text') || 'VIEW') : null,
      }));
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return cursor;
}
