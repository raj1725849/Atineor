'use client';
import React from 'react';
import { useMagneticButton } from '@/hooks/useMagneticButton';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
}

export default function MagneticButton({ children, className = "" }: MagneticButtonProps) {
  const ref = useMagneticButton();
  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}
