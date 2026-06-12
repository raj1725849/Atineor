import React from 'react';

interface SectionLabelProps {
  index: string;
  text: string;
}

export default function SectionLabel({ index, text }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-4 text-xs font-mono tracking-widest uppercase text-text-muted mb-12">
      <div className="w-8 h-[1px] bg-text-muted" />
      <span>{index}</span>
      <span>{text}</span>
    </div>
  );
}
