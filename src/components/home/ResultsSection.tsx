import React from 'react';
import SectionLabel from '../ui/SectionLabel';

export default function ResultsSection() {
  const cards = [
    { client: "Real Estate Developer — Pune", heading: "Lead response time cut from 4 hours to 47 seconds.", desc: "Automated WhatsApp follow-up, lead qualification, and agent assignment." },
    { client: "Marketing Agency — Delhi", heading: "3x increase in client reporting speed.", desc: "Automated weekly report generation and delivery to 28 clients simultaneously." },
    { client: "Interior Design Studio", heading: "Zero missed leads during off-hours.", desc: "AI assistant handles inquiries, books consultations, sends portfolios." },
    { client: "Real Estate Broker — Mumbai", heading: "Appointment booking fully automated.", desc: "Calendar sync, WhatsApp confirmation, and follow-up — no human touch required." }
  ];

  return (
    <section className="bg-bg-secondary px-6 lg:px-20 py-[120px]">
      <div className="max-w-[1440px] mx-auto">
        
        <div className="mb-16">
          <SectionLabel index="[06]" text="RESULTS" />
          <h2 className="font-display font-extrabold text-[clamp(36px,5vw,72px)] tracking-tighter leading-[1.0] text-text-primary">
            Systems that perform.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {cards.map((card, idx) => (
            <div 
              key={idx}
              className="bg-bg-primary border border-white/5 rounded-lg p-10 hover:border-white/10 transition-colors relative pl-12"
            >
              {/* Left accent border gradient bar */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-accent-blue to-accent-blue/30 rounded-l-lg" />
              
              <span className="font-mono text-[10px] text-text-muted tracking-widest uppercase mb-4 block">{card.client}</span>
              <h4 className="font-display text-xl lg:text-2xl font-bold text-text-primary mb-4 leading-snug">{card.heading}</h4>
              <p className="font-body text-text-secondary text-sm leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
