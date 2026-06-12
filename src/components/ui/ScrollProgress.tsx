'use client';
import React, { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setProgress(window.scrollY / totalHeight);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="scroll-progress-timeline fixed left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center z-50">
      <div className="w-[1px] h-[120px] bg-white/10 relative">
        <div 
          className="absolute top-0 left-0 w-full bg-accent-blue opacity-50 transition-all duration-75"
          style={{ height: `${progress * 100}%` }}
        />
        <div 
          className="absolute left-1/2 -translate-x-1/2 w-[6px] h-[6px] bg-accent-blue rounded-full transition-all duration-75"
          style={{ top: `${progress * 120}px` }}
        />
      </div>
    </div>
  );
}
