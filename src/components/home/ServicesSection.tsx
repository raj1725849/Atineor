'use client';
import React, { useState, useEffect, useRef } from 'react';
import SectionLabel from '../ui/SectionLabel';
import { SERVICES_LIST } from '@/constants/services';
import AIAutomationPreview from '../svg/previews/AIAutomationPreview';
import CRMPreview from '../svg/previews/CRMPreview';
import WhatsAppPreview from '../svg/previews/WhatsAppPreview';

export default function ServicesSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1; // Range: [-1, 1]
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1; // Range: [-1, 1]
    setMousePos({ x, y });
  };

  const renderCardContent = (id: string) => {
    switch (id) {
      case 'ai-systems':
        return <AIAutomationPreview />;
      case 'crm':
        return <CRMPreview />;
      case 'whatsapp':
        return <WhatsAppPreview />;
      case 'booking':
        return (
          <div className="w-full h-full bg-[#0E0E10] flex flex-col p-4 justify-between font-mono text-[9px] select-none text-left">
            <div className="flex justify-between border-b border-white/5 pb-2 text-text-secondary">
              <span>JUNE 2026</span>
              <span className="text-accent-blue-light animate-pulse">● CALENDAR</span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center mt-2 text-text-muted">
              <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
              <span>8</span><span>9</span><span className="text-accent-blue font-bold">10</span><span>11</span><span>12</span><span>13</span><span>14</span>
            </div>
            <div className="bg-accent-blue/10 text-accent-blue border border-accent-blue/20 rounded p-1.5 mt-2 flex justify-between items-center text-[8px]">
              <span>BOOKED: CRM FLOW SYNC</span>
              <span className="font-bold">14:00</span>
            </div>
          </div>
        );
      case 'chatbots':
        return (
          <div className="w-full h-full bg-[#0E0E10] flex flex-col p-4 justify-between font-mono text-[9px] gap-2 select-none text-left">
            <div className="flex gap-2 items-center text-text-secondary border-b border-white/5 pb-1">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>AGENT STATUS: ACTIVE</span>
            </div>
            <div className="flex flex-col gap-2 overflow-hidden flex-grow justify-end">
              <div className="bg-white/5 text-text-secondary rounded p-1.5 self-start max-w-[85%] text-[8px]">
                How can I assist your team today?
              </div>
              <div className="bg-accent-blue/20 text-text-primary rounded p-1.5 self-end max-w-[85%] text-[8px] border border-accent-blue/30">
                Automate invoice approvals.
              </div>
            </div>
          </div>
        );
      case 'voice':
        return (
          <div className="w-full h-full bg-[#0E0E10] flex flex-col p-4 justify-between font-mono text-[9px] select-none text-left">
            <div className="flex justify-between border-b border-white/5 pb-2 text-text-secondary">
              <span>VOICE ENGINE</span>
              <span className="text-accent-blue-light">LIVE SYNTHESIS</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 h-16">
              <div className="w-1 bg-accent-blue h-6 animate-bounce" style={{ animationDelay: '0.1s' }} />
              <div className="w-1 bg-accent-blue-light h-10 animate-bounce" style={{ animationDelay: '0.3s' }} />
              <div className="w-1 bg-accent-blue h-14 animate-bounce" style={{ animationDelay: '0.5s' }} />
              <div className="w-1 bg-accent-blue-light h-8 animate-bounce" style={{ animationDelay: '0.2s' }} />
              <div className="w-1 bg-accent-blue h-12 animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        );
      case 'internal':
        return (
          <div className="w-full h-full bg-[#0E0E10] flex flex-col p-4 justify-between font-mono text-[8px] select-none text-left">
            <div className="flex justify-between border-b border-white/5 pb-2 text-text-secondary">
              <span>OPERATIONS PIPELINE</span>
              <span className="text-text-muted">PAGE 1/1</span>
            </div>
            <div className="flex flex-col gap-1.5 mt-2">
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span className="text-text-secondary">TASK_ID</span>
                <span className="text-text-secondary">STATUS</span>
              </div>
              <div className="flex justify-between">
                <span>DATA_INGEST_01</span>
                <span className="text-green-500">[COMPLETED]</span>
              </div>
              <div className="flex justify-between">
                <span>ERP_EXPORT_02</span>
                <span className="text-accent-blue animate-pulse">[SYNCING]</span>
              </div>
            </div>
          </div>
        );
      case 'website':
        return (
          <div className="w-full h-full bg-[#0E0E10] flex flex-col p-3 justify-between font-mono text-[8px] gap-2 select-none text-left">
            <div className="h-2 bg-white/5 rounded w-full flex items-center px-1">
              <div className="w-1 h-1 rounded-full bg-white/20" />
            </div>
            <div className="flex gap-2 flex-grow">
              <div className="w-1/3 bg-accent-blue/10 border border-accent-blue/20 rounded flex items-center justify-center text-[7px] text-accent-blue font-bold">
                HERO
              </div>
              <div className="flex-grow flex flex-col gap-1">
                <div className="h-2 bg-white/5 rounded" />
                <div className="h-2 bg-white/5 rounded" />
                <div className="h-2 bg-white/5 rounded" />
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="w-full h-full bg-[#111] flex items-center justify-center font-mono text-[10px] text-text-secondary">
            [SCHEMATIC]
          </div>
        );
    }
  };

  // Staggered layout config for orbital cards on desktop
  const cardsConfig = [
    { id: 'ai-systems', top: '8%', left: '8%', factorX: -35, factorY: -35, anim: 'animate-float-1' },
    { id: 'crm', top: '6%', right: '10%', factorX: 30, factorY: 30, anim: 'animate-float-2' },
    { id: 'whatsapp', bottom: '10%', left: '8%', factorX: -25, factorY: 25, anim: 'animate-float-3' },
    { id: 'booking', top: '8%', left: '42%', factorX: -20, factorY: -15, anim: 'animate-float-2' },
    { id: 'chatbots', top: '40%', left: '4%', factorX: 20, factorY: -30, anim: 'animate-float-4' },
    { id: 'voice', bottom: '8%', right: '12%', factorX: 35, factorY: -30, anim: 'animate-float-1' },
    { id: 'internal', bottom: '10%', left: '44%', factorX: 15, factorY: 35, anim: 'animate-float-3' },
    { id: 'website', top: '40%', right: '4%', factorX: -30, factorY: 20, anim: 'animate-float-4' }
  ];

  return (
    <section 
      ref={containerRef}
      className="relative bg-bg-primary px-6 lg:px-20 py-[120px] select-none overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Injected Continuous CSS Floating Animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float-1 {
          0% { transform: translate(0px, 0px) rotate(0deg); }
          50% { transform: translate(-8px, -12px) rotate(1deg); }
          100% { transform: translate(0px, 0px) rotate(0deg); }
        }
        @keyframes float-2 {
          0% { transform: translate(0px, 0px) rotate(0deg); }
          50% { transform: translate(10px, -8px) rotate(-1.5deg); }
          100% { transform: translate(0px, 0px) rotate(0deg); }
        }
        @keyframes float-3 {
          0% { transform: translate(0px, 0px) rotate(0deg); }
          50% { transform: translate(-12px, 10px) rotate(0.8deg); }
          100% { transform: translate(0px, 0px) rotate(0deg); }
        }
        @keyframes float-4 {
          0% { transform: translate(0px, 0px) rotate(0deg); }
          50% { transform: translate(8px, 12px) rotate(-1deg); }
          100% { transform: translate(0px, 0px) rotate(0deg); }
        }
        .animate-float-1 { animation: float-1 7s ease-in-out infinite; }
        .animate-float-2 { animation: float-2 9s ease-in-out infinite; }
        .animate-float-3 { animation: float-3 8s ease-in-out infinite; }
        .animate-float-4 { animation: float-4 10s ease-in-out infinite; }
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />

      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="mb-16">
          <SectionLabel index="[03]" text="WHAT WE BUILD" />
          <h2 className="font-display font-extrabold text-[clamp(40px,6vw,80px)] tracking-tighter leading-[0.95] text-text-primary">
            What we <span className="font-serif italic text-accent-blue-light">specialize in.</span>
          </h2>
        </div>

        {/* MOBILE LAYOUT: Swipeable Card Deck of mockups */}
        <div className="md:hidden w-full flex overflow-x-auto snap-x snap-mandatory gap-6 scrollbar-none py-6 px-2">
          {SERVICES_LIST.map((item) => (
            <div 
              key={item.id}
              className="snap-center shrink-0 w-[280px]"
            >
              {/* Mockup Frame Card Container */}
              <div className="w-full h-[180px] bg-[#0A0A0C] border border-white/10 rounded flex flex-col relative">
                {/* Corner marks */}
                <span className="absolute -top-1 -left-1 text-[8px] font-mono text-text-muted select-none">+</span>
                <span className="absolute -top-1 -right-1 text-[8px] font-mono text-text-muted select-none">+</span>
                <span className="absolute -bottom-1 -left-1 text-[8px] font-mono text-text-muted select-none">+</span>
                <span className="absolute -bottom-1 -right-1 text-[8px] font-mono text-text-muted select-none">+</span>

                {/* Window Header */}
                <div className="h-6 bg-[#0E0E10] border-b border-white/5 px-2 flex items-center justify-between">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
                  </div>
                  <span className="font-mono text-[8px] text-text-muted truncate max-w-[150px]">
                    {item.name}
                  </span>
                </div>

                {/* Window Body */}
                <div className="flex-grow overflow-hidden relative">
                  {renderCardContent(item.id)}
                  <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#0A0A0C] to-transparent pointer-events-none" />
                </div>

                {/* Window Footer */}
                <div className="p-2.5 bg-[#0A0A0C] border-t border-white/5 flex items-center justify-between text-[8px] font-mono">
                  <span className="text-text-secondary uppercase font-bold truncate max-w-[160px]">{item.name}</span>
                  <span className="text-text-muted">{item.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DESKTOP LAYOUT: Interactive Floating Mockup Orbit */}
        <div className="hidden md:flex relative w-full min-h-[640px] items-center justify-center">
          
          {/* Centered Core Typography */}
          <div className="text-center max-w-[480px] z-10 pointer-events-none px-6">
            <h3 className="font-display font-extrabold text-2xl lg:text-3xl text-text-primary leading-tight tracking-tight mb-4">
              We design & build custom systems that eliminate manual operations.
            </h3>
            <p className="font-body text-text-secondary text-xs tracking-wider uppercase">
              Hover over our floating specializations to inspect schematics.
            </p>
          </div>

          {/* Floating Orbit Cards */}
          {cardsConfig.map((config) => {
            const service = SERVICES_LIST.find((s) => s.id === config.id);
            if (!service) return null;

            const isHovered = activeCard === config.id;
            const translateX = mousePos.x * config.factorX;
            const translateY = mousePos.y * config.factorY;

            return (
              <div
                key={config.id}
                onMouseEnter={() => setActiveCard(config.id)}
                onMouseLeave={() => setActiveCard(null)}
                style={{
                  position: 'absolute',
                  top: config.top,
                  left: config.left,
                  right: config.right,
                  bottom: config.bottom,
                  transform: `translate3d(${translateX}px, ${translateY}px, 0)`,
                  transition: isHovered ? 'none' : 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
                  zIndex: isHovered ? 50 : 20
                }}
                className="group cursor-pointer select-none"
              >
                {/* Floating CSS Child Animation */}
                <div className={`${config.anim}`}>
                  
                  {/* Mockup Frame Card Container */}
                  <div className={`w-[220px] h-[160px] bg-[#0A0A0C] border ${
                    isHovered 
                      ? 'border-accent-blue shadow-lg shadow-accent-blue/15 scale-[1.06]' 
                      : 'border-white/5 hover:border-white/20'
                  } transition-all duration-300 relative flex flex-col`}>
                    
                    {/* Corner marks */}
                    <span className="absolute -top-1 -left-1 text-[8px] font-mono text-text-muted select-none">+</span>
                    <span className="absolute -top-1 -right-1 text-[8px] font-mono text-text-muted select-none">+</span>
                    <span className="absolute -bottom-1 -left-1 text-[8px] font-mono text-text-muted select-none">+</span>
                    <span className="absolute -bottom-1 -right-1 text-[8px] font-mono text-text-muted select-none">+</span>

                    {/* Window Header */}
                    <div className="h-6 bg-[#0E0E10] border-b border-white/5 px-2 flex items-center justify-between">
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
                      </div>
                      <span className="font-mono text-[8px] text-text-muted truncate max-w-[120px]">
                        {service.name}
                      </span>
                    </div>

                    {/* Window Body (Visual content) */}
                    <div className="flex-grow overflow-hidden relative">
                      {renderCardContent(config.id)}
                      
                      {/* Dark gradient fade on bottom */}
                      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#0A0A0C] to-transparent pointer-events-none" />
                    </div>

                    {/* Window footer/label overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-2 bg-[#0A0A0C]/90 border-t border-white/5 flex items-center justify-between text-[8px] font-mono">
                      <span className="text-text-secondary truncate max-w-[120px] uppercase font-bold">{service.name}</span>
                      <span className="text-text-muted">{service.index}</span>
                    </div>

                    {/* Tags popup overlay visible on hover */}
                    <div className={`absolute -bottom-8 left-0 right-0 bg-accent-blue text-white font-mono text-[7px] tracking-wider text-center py-1.5 uppercase transition-all duration-300 ${
                      isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
                    }`}>
                      {service.tags}
                    </div>

                  </div>

                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
