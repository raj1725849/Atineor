'use client';
import React, { useRef } from 'react';
import Link from 'next/link';
import { PORTFOLIO_PROJECTS } from '@/constants/projects';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const homepageProjects = PORTFOLIO_PROJECTS.slice(0, 4);
  const COLLAPSED_HEIGHT = 80;
  const TOP_OFFSET = 100; // Base offset below the fixed navigation

  useGSAP(() => {
    // Parallax & scale effects as cards scroll and stack
    cardsRef.current.forEach((card, index) => {
      if (!card) return;
      const imageContainer = card.querySelector('.project-image-wrapper');
      
      const isLast = index === homepageProjects.length - 1;
      if (isLast) return;

      // When the *next* card reaches this card's sticky top, this card is fully covered 
      // except for the collapsed strip.
      if (imageContainer) {
        gsap.to(imageContainer, {
          scrollTrigger: {
            trigger: card,
            start: `top top+=${TOP_OFFSET + index * COLLAPSED_HEIGHT}`,
            end: () => `+=${window.innerHeight * 0.7 - COLLAPSED_HEIGHT}`,
            scrub: true,
          },
          scale: 0.9,
          opacity: 0.2,
          y: -50,
          ease: "none"
        });
      }
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="bg-bg-primary px-6 lg:px-20 py-[120px] select-none relative z-10 border-t border-white/5 pb-[30vh]">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-white/5 pb-8 relative z-[100] bg-bg-primary">
          <h2 className="font-serif italic font-light text-[clamp(48px,8vw,110px)] tracking-tighter leading-none text-text-primary">
            (Selected)
          </h2>
          <h2 className="font-serif font-bold text-[clamp(48px,8vw,110px)] tracking-tighter leading-none text-text-primary md:text-right mt-2 md:mt-0">
            Work
          </h2>
        </div>

        {/* Table Headings (Sticky) */}
        <div 
          className="sticky z-[90] bg-bg-primary grid grid-cols-12 gap-4 border-b border-white/10 pb-4 text-[10px] font-mono tracking-widest text-text-muted uppercase mb-4" 
          style={{ top: `${TOP_OFFSET - 40}px` }}
        >
          <div className="col-span-5 md:col-span-6">BRAND</div>
          <div className="col-span-4 md:col-span-4">INDUSTRY</div>
          <div className="col-span-3 md:col-span-2 text-right">YEAR</div>
        </div>

        {/* Stacking Rows */}
        <div ref={containerRef} className="flex flex-col w-full relative pt-4">
          {homepageProjects.map((project, index) => {
            return (
              <div
                key={project.id}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="group flex flex-col overflow-hidden bg-bg-primary sticky shadow-[0_-15px_30px_rgba(0,0,0,0.6)] rounded-t-2xl border-t border-white/10 origin-top"
                style={{ 
                  height: '70vh', 
                  top: `${TOP_OFFSET + index * COLLAPSED_HEIGHT}px`,
                  zIndex: 10 + index // Ensure stacking order
                }}
              >
                {/* Collapsed Row Content (Always visible at top of card) */}
                <Link
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid grid-cols-12 gap-4 items-center cursor-pointer transition-all w-full px-6 bg-bg-primary z-20 hover:bg-white/[0.02]"
                  style={{ height: `${COLLAPSED_HEIGHT}px`, flexShrink: 0 }}
                >
                  <div className="col-span-5 md:col-span-6 flex items-center gap-4">
                    <span className="font-mono text-xs text-text-muted hidden md:inline-block">0{index + 1}</span>
                    <span className="font-serif text-xl lg:text-3xl text-text-secondary group-hover:text-text-primary transition-colors duration-300">
                      {project.name}
                    </span>
                  </div>

                  <div className="col-span-4 md:col-span-4 font-mono text-xs text-text-muted group-hover:text-text-secondary transition-colors duration-300">
                    {project.category}
                  </div>

                  <div className="col-span-3 md:col-span-2 flex items-center justify-end gap-4 font-mono text-xs text-text-muted group-hover:text-text-secondary transition-colors duration-300">
                    <span>{project.year}</span>
                  </div>
                </Link>

                {/* Abstract Visual Area (Fades and shrinks as next card covers it) */}
                <div className="project-image-wrapper relative flex-1 w-full px-6 pb-6 overflow-hidden bg-bg-primary z-10 pointer-events-none">
                  <div className="w-full h-full relative overflow-hidden rounded-xl border border-white/5 bg-bg-secondary">
                    {/* Large Project Image banner */}
                    <img 
                      src={project.image} 
                      alt={project.name}
                      className="w-full h-full object-cover object-top grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-accent-blue/10 mix-blend-color" />

                    {/* Corner decorators */}
                    <span className="absolute top-4 left-4 text-[10px] font-mono text-white/40">+</span>
                    <span className="absolute top-4 right-4 text-[10px] font-mono text-white/40">+</span>
                    <span className="absolute bottom-4 left-4 text-[10px] font-mono text-white/40">+</span>
                    <span className="absolute bottom-4 right-4 text-[10px] font-mono text-white/40">+</span>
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

