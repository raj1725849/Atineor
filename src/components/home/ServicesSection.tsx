'use client';
import React, { useState, useEffect } from 'react';
import SectionLabel from '../ui/SectionLabel';
import ServicePreviewWindow from './ServicePreviewWindow';
import { SERVICES_LIST } from '@/constants/services';
import AIAutomationPreview from '../svg/previews/AIAutomationPreview';
import CRMPreview from '../svg/previews/CRMPreview';
import WhatsAppPreview from '../svg/previews/WhatsAppPreview';

export default function ServicesSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    setIsMobile(!media.matches);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isMobile) return;
    setMouseCoords({ x: e.clientX, y: e.clientY });
  };

  const renderPreviewContent = (id: string) => {
    switch (id) {
      case 'ai-systems':
        return <AIAutomationPreview />;
      case 'crm':
        return <CRMPreview />;
      case 'whatsapp':
        return <WhatsAppPreview />;
      default:
        return (
          <div className="w-full h-full bg-[#111] flex items-center justify-center font-mono text-[10px] text-text-secondary">
            [SYSTEM SCHEMATIC]
          </div>
        );
    }
  };

  return (
    <section 
      className="relative bg-bg-primary px-6 lg:px-20 py-[120px] select-none"
      onMouseMove={handleMouseMove}
      data-cursor-drag="true"
      data-cursor-text="VIEW"
    >
      <div className="max-w-[1440px] mx-auto relative">
        
        <div className="mb-16">
          <SectionLabel index="[03]" text="WHAT WE BUILD" />
          <h2 className="font-display font-extrabold text-[clamp(40px,6vw,80px)] tracking-tighter leading-[0.95] text-text-primary">
            What we've <span className="font-serif italic text-accent-blue-light">built.</span>
          </h2>
        </div>

        {/* List items */}
        <div className="w-full border-t border-white/5">
          {SERVICES_LIST.map((item) => (
            <div
              key={item.id}
              onMouseEnter={() => !isMobile && setActiveId(item.id)}
              onMouseLeave={() => !isMobile && setActiveId(null)}
              className="group h-[88px] flex items-center justify-between border-b border-white/5 cursor-pointer transition-all duration-300 hover:bg-gradient-to-r hover:from-accent-blue/5 hover:to-transparent px-2"
            >
              <div className="flex items-center gap-6">
                <span className="font-mono text-xs text-text-muted">{`[${item.index}]`}</span>
                <span className="font-display text-xl lg:text-3xl font-bold text-text-secondary group-hover:text-text-primary transition-colors duration-200">
                  {item.name}
                </span>
              </div>

              <div className="flex items-center gap-8 font-mono text-[11px] text-text-muted">
                <span className="hidden md:inline group-hover:text-text-secondary transition-colors">{`[${item.tags}]`}</span>
                <span className="group-hover:text-text-secondary transition-colors">{`${item.year} →`}</span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Cursor Floating Preview */}
      {!isMobile && (
        <ServicePreviewWindow activeId={activeId} x={mouseCoords.x} y={mouseCoords.y}>
          {activeId && renderPreviewContent(activeId)}
        </ServicePreviewWindow>
      )}

    </section>
  );
}
