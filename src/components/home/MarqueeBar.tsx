import React from 'react';

export default function MarqueeBar() {
  const items = [
    "Real Estate Automation",
    "WhatsApp Bots",
    "CRM Automation",
    "Lead Management",
    "AI Assistants",
    "Appointment Booking",
    "Voice Agents",
    "Workflow Systems"
  ];

  // Duplicate list to achieve infinite seamless scrolling
  const marqueeItems = [...items, ...items];

  return (
    <section className="w-full h-14 bg-bg-secondary border-y border-white/5 flex items-center overflow-hidden relative">
      {/* Left and right masks for fading margins */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg-secondary to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bg-secondary to-transparent z-10 pointer-events-none" />
      
      <div className="animate-marquee whitespace-nowrap flex items-center gap-12 select-none">
        {marqueeItems.map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 font-mono text-[11px] text-text-secondary tracking-wider uppercase">
            <span>{item}</span>
            <span className="text-text-muted">&#9670;</span>
          </div>
        ))}
      </div>
    </section>
  );
}
