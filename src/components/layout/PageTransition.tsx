'use client';
import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => setIsTransitioning(false), 900);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Use light overlay when transitioning FROM or TO contact page
  const sweepColor = pathname === '/contact' ? '#F0F0F0' : '#0A0A0A';

  return (
    <div className="page-transition-wrapper relative min-h-screen">
      <AnimatePresence mode="wait">
        <motion.div 
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {/* SVG Liquid Sweep wipe overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div 
            className="fixed inset-0 w-full h-full pointer-events-none z-[999]"
            style={{ backgroundColor: sweepColor }}
            initial={{ translateY: '100%' }}
            animate={{ translateY: '0%' }}
            exit={{ translateY: '-100%' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <svg 
              className="absolute bottom-full left-0 w-full h-[120px] rotate-180" 
              viewBox="0 0 100 100" 
              preserveAspectRatio="none"
              style={{ fill: sweepColor }}
            >
              <path d="M0,100 C30,40 70,40 100,100 Z"></path>
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
