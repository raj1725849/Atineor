'use client';
import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface ServicePreviewWindowProps {
  activeId: string | null;
  x: number;
  y: number;
  children: React.ReactNode;
}

export default function ServicePreviewWindow({ activeId, x, y, children }: ServicePreviewWindowProps) {
  return (
    <AnimatePresence>
      {activeId && (
        <motion.div
          className="floating-preview-card fixed w-[320px] h-[200px] bg-bg-secondary border border-accent-blue/20 rounded-lg shadow-[0_24px_64px_rgba(0,0,0,0.6),0_0_0_1px_rgba(45,107,255,0.1)] overflow-hidden pointer-events-none z-[100]"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ 
            left: `${x + 24}px`, 
            top: `${y - 100}px` 
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
