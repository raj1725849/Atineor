'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import gsap from 'gsap';

// Dynamic import of Three.js canvas to optimize initial bundle (LCP)
const HeroBackground = dynamic(() => import('../canvas/HeroBackground'), { ssr: false });

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const line1 = useRef<HTMLDivElement>(null);
  const line2 = useRef<HTMLDivElement>(null);
  const line3 = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo('.section-label-hero', 
        { y: 12, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.6, ease: "power4.out" }
      );

      // Animate headlines character by character (or whole words for simplified SplitText)
      tl.fromTo([line1.current, line2.current, line3.current],
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power4.out" },
        "-=0.3"
      );

      tl.fromTo(descRef.current,
        { x: 20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power4.out" },
        "-=0.4"
      );

      tl.fromTo(scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        "-=0.2"
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-[100dvh] flex flex-col justify-center px-5 lg:px-20 overflow-hidden bg-bg-primary pt-[100px] lg:pt-20"
    >
      <HeroBackground />

      <div className="max-w-[1440px] mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 relative mt-12">
        
        <div className="lg:col-span-8 flex flex-col items-start">
          <div className="section-label-hero flex items-center gap-4 text-xs font-mono tracking-widest uppercase text-text-muted mb-12">
            <div className="w-8 h-[1px] bg-text-muted" />
            <span>[01]</span>
            <span>INTELLIGENT AUTOMATION</span>
          </div>

          <div className="font-display font-extrabold text-[clamp(40px,11vw,72px)] md:text-[clamp(48px,9vw,112px)] tracking-[-0.03em] md:tracking-tighter leading-[0.88]">
            <div ref={line1} className="overflow-hidden opacity-0 text-text-primary">Automate.</div>
            <div ref={line2} className="overflow-hidden opacity-0 text-text-primary">Accelerate.</div>
            <div ref={line3} className="overflow-hidden opacity-0 text-accent-blue-light">Dominate.</div>
          </div>
        </div>

        <div 
          ref={descRef} 
          className="lg:col-span-4 flex flex-col justify-end items-start lg:items-end opacity-0 lg:text-right mt-[40px] lg:mt-0"
        >
          <div className="w-full max-w-none lg:max-w-[320px]">
            <p className="font-body text-text-secondary text-sm md:text-base leading-relaxed mb-6 lg:mb-8">
              We build intelligent business systems that eliminate manual operations — so your team closes deals instead of chasing them.
            </p>
            <Link 
              href="/services" 
              className="font-body text-text-primary text-xs font-medium tracking-widest uppercase border-b border-accent-blue pb-1 hover:text-accent-blue-light transition-colors"
            >
              SEE OUR SYSTEMS &rarr;
            </Link>
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div 
        ref={scrollRef} 
        className="hidden md:flex absolute bottom-8 left-6 lg:left-20 flex-col items-start gap-3 opacity-0 z-10"
      >
        <span className="font-mono text-[10px] text-text-muted tracking-widest uppercase">SCROLL</span>
        <div className="w-[1px] h-8 bg-text-muted relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-accent-blue animate-bounce" />
        </div>
      </div>

    </section>
  );
}
