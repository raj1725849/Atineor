'use client';
import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [footerHeight, setFooterHeight] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (footerRef.current) {
        setFooterHeight(footerRef.current.offsetHeight);
      }
    };
    
    // Initial update + small delay to ensure fonts/images loaded
    updateHeight();
    const timeout = setTimeout(updateHeight, 500);
    
    window.addEventListener('resize', updateHeight);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', updateHeight);
    };
  }, []);

  return (
    <>
      {/* Spacer to push content up so the fixed footer can be revealed */}
      <div style={{ height: footerHeight }} className="relative z-0 pointer-events-none" />
      
      <footer 
        ref={footerRef}
        className="bg-bg-primary fixed bottom-0 left-0 w-full z-[-1] overflow-hidden px-6 lg:px-20 pt-24 pb-12 font-body text-sm text-text-secondary select-none border-t border-white/5"
      >
        {/* Background Halftone Hands Graphic */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.06] bg-center bg-no-repeat bg-cover z-0"
          style={{ backgroundImage: `url('/images/footer_hands.png')` }}
        />

        <div className="max-w-[1440px] mx-auto relative z-10">
          
          {/* Top Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-20">
            
            {/* Left Block */}
            <div className="md:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] text-text-muted tracking-widest uppercase mb-1">GET IN TOUCH</span>
                <a 
                  href="mailto:visheshsrivastav1758@gmail.com" 
                  className="font-display text-lg lg:text-2xl font-bold text-text-primary hover:text-accent-blue-light transition-colors duration-300 break-all"
                >
                  visheshsrivastav1758@gmail.com
                </a>
                <a 
                  href="tel:8960400631" 
                  className="font-display text-lg lg:text-2xl font-bold text-text-primary hover:text-accent-blue-light transition-colors duration-300 mt-2"
                >
                  +91 8960400631
                </a>
              </div>
              
              <div className="font-mono text-xs text-text-muted mt-4">
                <span>© 2026 ATINEOR. ALL RIGHTS RESERVED.</span>
              </div>
            </div>

            {/* Right Blocks - Links */}
            <div className="md:col-span-6 grid grid-cols-2 gap-8 md:justify-items-end">
              
              {/* Column 1 (Socials) */}
              <div className="flex flex-col gap-3 md:items-end">
                <span className="font-mono text-[10px] text-text-muted tracking-widest uppercase mb-2">SOCIAL</span>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors duration-300">INSTAGRAM</a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-text-primary transition-colors duration-300">LINKEDIN</a>
              </div>

              {/* Column 2 (Company Navigation) */}
              <div className="flex flex-col gap-3 md:items-end">
                <span className="font-mono text-[10px] text-text-muted tracking-widest uppercase mb-2">NAVIGATION</span>
                <Link href="/work" className="hover:text-text-primary transition-colors duration-300">WORK</Link>
                <Link href="/services" className="hover:text-text-primary transition-colors duration-300">SERVICES</Link>
                <Link href="/contact" className="hover:text-text-primary transition-colors duration-300">CONTACT</Link>
              </div>

            </div>

          </div>

          {/* Bottom Giant Brand Text */}
          <div className="border-t border-white/5 pt-16 flex justify-center items-center">
            <h2 className="text-[clamp(44px,14vw,200px)] tracking-tighter leading-none text-text-primary select-none text-center flex items-baseline justify-center">
              <span className="font-display font-extrabold uppercase">ATIN</span>
              <span className="font-serif font-medium italic text-accent-blue-light lowercase">eor</span>
              <span className="text-accent-blue font-display font-extrabold">.</span>
            </h2>
          </div>

        </div>
      </footer>
    </>
  );
}

