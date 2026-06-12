import React from 'react';
import SectionLabel from '../ui/SectionLabel';

export default function ProcessSection() {
  const steps = [
    { num: "01", title: "Discovery", desc: "We map your current workflow and identify every point of friction, delay, and manual effort." },
    { num: "02", title: "Architecture", desc: "We design the automation system — every trigger, condition, action, and integration point." },
    { num: "03", title: "Build & Test", desc: "We build, integrate, and stress-test the system before a single lead touches it." },
    { num: "04", title: "Deploy & Scale", desc: "We deploy, monitor, and continuously optimize as your volume grows." }
  ];

  return (
    <section className="bg-bg-primary px-6 lg:px-20 py-[120px] overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        
        <div className="mb-16">
          <SectionLabel index="[05]" text="THE PROCESS" />
          <h2 className="font-display font-extrabold text-[clamp(36px,5vw,72px)] tracking-tighter leading-[1.0] text-text-primary">
            How we build.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => (
            <div 
              key={step.num}
              className="group relative bg-white/[0.02] border border-white/5 rounded-lg p-10 transition-all duration-300 hover:border-accent-blue/30 hover:bg-accent-blue/[0.04]"
            >
              {/* Connecting arrow path layout */}
              {idx < 3 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 text-accent-blue/35 font-mono text-xl z-10 transition-transform group-hover:translate-x-1 duration-300">
                  &rarr;
                </div>
              )}
              
              <div className="font-display text-5xl font-extrabold text-accent-blue/15 mb-6 select-none">
                {step.num}
              </div>
              
              <h4 className="font-display text-xl font-bold text-text-primary mb-4">{step.title}</h4>
              <p className="font-body text-text-secondary text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
