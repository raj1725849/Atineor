'use client';
import React from 'react';
import Link from 'next/link';
import MagneticButton from '../ui/MagneticButton';
import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section className="bg-bg-primary px-6 lg:px-20 py-40 text-center relative overflow-hidden flex flex-col items-center">
      
      {/* Glow backdrop blob */}
      <motion.div 
        className="absolute w-[600px] h-[400px] bg-accent-blue/10 rounded-full blur-[100px] pointer-events-none z-0"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
      />

      <div className="max-w-[1440px] mx-auto w-full relative z-10 flex flex-col items-center">
        
        <span className="font-mono text-xs text-text-muted tracking-[0.15em] uppercase mb-8">READY TO AUTOMATE?</span>
        
        <h2 className="font-display font-extrabold text-[clamp(44px,7vw,96px)] tracking-tighter leading-[0.9] text-text-primary mb-8">
          Stop managing.<br/>Start scaling.
        </h2>

        <p className="font-body text-text-secondary text-lg md:text-xl leading-relaxed mb-12 max-w-[500px]">
          Your systems should run your business. Let's build them.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <MagneticButton>
            <Link
              href="/contact"
              className="inline-block bg-gradient-to-r from-accent-blue to-accent-blue/80 hover:scale-[1.02] text-white font-body text-sm font-semibold tracking-wider uppercase px-8 py-4 rounded border border-accent-blue/30 shadow-[0_4px_20px_rgba(45,107,255,0.4)] transition-all duration-300"
            >
              Book a Free Call &rarr;
            </Link>
          </MagneticButton>

          <Link
            href="/work"
            className="inline-block bg-transparent text-text-secondary hover:text-text-primary font-body text-sm font-medium tracking-wider uppercase px-8 py-4 rounded border border-white/10 hover:border-white/30 transition-all duration-300"
          >
            View Our Work
          </Link>
        </div>

      </div>

    </section>
  );
}
