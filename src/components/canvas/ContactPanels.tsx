'use client';
import React from 'react';

export default function ContactPanels({ width, height }: { width: string; height: string }) {
  return (
    <div 
      className="relative border border-accent-blue/20 bg-[#0A0A0A] overflow-hidden"
      style={{ width, height }}
    >
      {/* Ambient static gradient simulation */}
      <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue/30 via-bg-primary to-accent-blue/5 animate-pulse" />
      <div className="absolute top-2 left-2 text-neutral-600 font-mono text-xs font-semibold select-none">+</div>
      <div className="absolute top-2 right-2 text-neutral-600 font-mono text-xs font-semibold select-none">+</div>
      <div className="absolute bottom-2 left-2 text-neutral-600 font-mono text-xs font-semibold select-none">+</div>
      <div className="absolute bottom-2 right-2 text-neutral-600 font-mono text-xs font-semibold select-none">+</div>
    </div>
  );
}
