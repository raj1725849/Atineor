import React from 'react';

export default function WhatsAppPreview() {
  return (
    <div className="bg-[#111] w-full h-full flex flex-col justify-center gap-3 p-5 font-mono text-[9px] text-left">
      <div className="bg-accent-blue/15 border border-accent-blue/30 rounded p-2 text-text-primary self-start max-w-[80%] animate-pulse">
        New Lead Inquired ◆ 22:54
      </div>
      <div className="bg-bg-tertiary border border-white/5 rounded p-2 text-accent-blue-light self-end max-w-[80%]">
        Auto-reply sent in 2s ✓
      </div>
    </div>
  );
}
