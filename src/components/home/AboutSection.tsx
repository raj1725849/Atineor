'use client';
import React, { useEffect, useRef } from 'react';
import SectionLabel from '../ui/SectionLabel';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stat1 = useRef<HTMLDivElement>(null);
  const stat2 = useRef<HTMLDivElement>(null);
  const stat3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stats = [
      { ref: stat1.current, val: 60, suffix: "s" },
      { ref: stat2.current, val: 98, suffix: "%" },
      { ref: stat3.current, val: 24, suffix: "/7" }
    ];

    const ctx = gsap.context(() => {
      stats.forEach((stat) => {
        if (!stat.ref) return;
        gsap.fromTo(stat.ref, 
          { textContent: "0" },
          { 
            textContent: stat.val.toString(),
            duration: 1.5,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stat.ref,
              start: "top 85%",
              toggleActions: "play none none reverse"
            },
            snap: { textContent: 1 },
            onUpdate: function() {
              if (stat.ref) {
                stat.ref.textContent = Math.ceil(Number(stat.ref.textContent)) + stat.suffix;
              }
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="bg-bg-secondary px-6 lg:px-20 py-[120px]"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col justify-start">
          <SectionLabel index="[04]" text="WHO WE ARE" />
          <h2 className="font-display font-extrabold text-[clamp(36px,5vw,72px)] tracking-tighter leading-[1.0] text-text-primary mb-10">
            Not just tools.<br/>Intelligent systems.
          </h2>
          
          <div className="font-body text-text-secondary text-base md:text-lg leading-relaxed max-w-[520px] flex flex-col gap-6">
            <p>
              Atineor builds business infrastructure — not just integrations. We design systems that think, respond, and act on behalf of your business around the clock, without requiring a single manual input from your team.
            </p>
            <p>
              Every system is architected from first principles around your specific business process. We don't sell packages. We sell outcomes.
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-5 flex flex-col justify-center gap-8 border-t lg:border-t-0 border-white/5 pt-10 lg:pt-0">
          
          <div className="border-b border-white/5 pb-8">
            <div ref={stat1} className="font-display text-5xl lg:text-7xl font-extrabold text-text-primary mb-2">0s</div>
            <div className="font-body text-text-secondary text-sm">Average lead response time</div>
          </div>

          <div className="border-b border-white/5 pb-8">
            <div ref={stat2} className="font-display text-5xl lg:text-7xl font-extrabold text-text-primary mb-2">0%</div>
            <div className="font-body text-text-secondary text-sm">Reduction in manual follow-up work</div>
          </div>

          <div>
            <div ref={stat3} className="font-display text-5xl lg:text-7xl font-extrabold text-accent-blue-light mb-2">0/7</div>
            <div className="font-body text-text-secondary text-sm">Systems active — no team required</div>
          </div>

        </div>

      </div>
    </section>
  );
}
