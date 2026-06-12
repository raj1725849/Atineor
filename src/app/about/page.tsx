import React from 'react';
import SectionLabel from '@/components/ui/SectionLabel';
import CTASection from '@/components/home/CTASection';

export default function AboutPage() {
  return (
    <div className="bg-bg-primary min-h-screen">
      
      {/* Hero */}
      <section className="px-6 lg:px-20 py-24 border-b border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <SectionLabel index="[04]" text="OUR PHILOSOPHY" />
          <h1 className="font-display font-extrabold text-[clamp(44px,7vw,96px)] tracking-tighter leading-[0.95] text-text-primary mb-6">
            Built on intent.
          </h1>
          <p className="font-body text-text-secondary text-lg max-w-[500px]">
            Why Atineor exists and how we think about workflow engineering.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="px-6 lg:px-20 py-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 font-body">
          <div>
            <h3 className="font-display text-2xl font-bold text-text-primary mb-6">Our Mission</h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              We believe that human potential is wasted on repetitive operational administrative friction. We engineer robust, autonomous layers that handle these chores reliably.
            </p>
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-text-primary mb-6">Our Values</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-bg-secondary border border-white/5 rounded p-6">
                <div className="font-mono text-accent-blue-light mb-2">01</div>
                <h5 className="font-bold text-xs uppercase mb-2">Intention</h5>
                <p className="text-[11px] text-text-secondary">Deliberate spacing, architecture, and code design.</p>
              </div>
              <div className="bg-bg-secondary border border-white/5 rounded p-6">
                <div className="font-mono text-accent-blue-light mb-2">02</div>
                <h5 className="font-bold text-xs uppercase mb-2">Outcome</h5>
                <p className="text-[11px] text-text-secondary">We focus purely on measurable client time savings.</p>
              </div>
              <div className="bg-bg-secondary border border-white/5 rounded p-6">
                <div className="font-mono text-accent-blue-light mb-2">03</div>
                <h5 className="font-bold text-xs uppercase mb-2">Precision</h5>
                <p className="text-[11px] text-text-secondary">Highly optimized loops with TDD verification.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
