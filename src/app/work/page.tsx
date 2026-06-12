import React from 'react';
import SectionLabel from '@/components/ui/SectionLabel';
import CTASection from '@/components/home/CTASection';
import { SERVICES_LIST } from '@/constants/services';
import Link from 'next/link';

export default function WorkPage() {
  return (
    <div className="bg-bg-primary min-h-screen">
      <section className="px-6 lg:px-20 py-24 border-b border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <SectionLabel index="[03]" text="SELECTED WORK" />
          <h1 className="font-display font-extrabold text-[clamp(44px,7vw,96px)] tracking-tighter leading-[0.95] text-text-primary mb-6">
            What we've built.
          </h1>
        </div>
      </section>

      <section className="px-6 lg:px-20 py-20">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES_LIST.map((service, idx) => (
            <Link 
              href={`/work/${service.id}`}
              key={service.id}
              className="bg-bg-secondary border border-white/5 rounded-lg overflow-hidden group hover:border-white/10 transition-colors"
            >
              <div className="h-60 bg-bg-tertiary flex items-center justify-center text-text-muted font-mono text-xs">
                {`[CASE STUDY SCHEMATIC 0${idx+1}]`}
              </div>
              <div className="p-8">
                <span className="font-mono text-[10px] text-text-muted uppercase block mb-2">{service.tags}</span>
                <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent-blue transition-colors">{service.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
