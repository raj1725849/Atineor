'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useCursor } from '@/hooks/useCursor';

export default function CustomCursor() {
  const cursor = useCursor();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    setIsMobile(!media.matches);
  }, []);

  useEffect(() => {
    if (isMobile || !cursorRef.current) return;
    const el = cursorRef.current;
    el.style.transform = `translate3d(${cursor.x}px, ${cursor.y}px, 0)`;
  }, [cursor.x, cursor.y, isMobile]);

  if (isMobile) return null;

  let sizeClass = "w-[10px] h-[10px] bg-text-primary mix-blend-difference";
  if (cursor.hovering) {
    sizeClass = "w-[40px] h-[40px] bg-accent-blue/80 mix-blend-normal -translate-x-1/2 -translate-y-1/2";
  } else if (cursor.dragText) {
    sizeClass = "w-[80px] h-[80px] bg-accent-blue/85 mix-blend-normal -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-[10px] font-mono tracking-widest text-white";
  } else {
    sizeClass += " -translate-x-1/2 -translate-y-1/2";
  }

  return (
    <div 
      ref={cursorRef}
      className={`custom-cursor-dot fixed top-0 left-0 rounded-full pointer-events-none z-[9999] transition-[width,height,background-color] duration-300 ease-out will-change-transform ${sizeClass}`}
    >
      {cursor.dragText && !cursor.hovering && cursor.dragText}
    </div>
  );
}
