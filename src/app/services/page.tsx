import React from 'react';
import SectionLabel from '@/components/ui/SectionLabel';
import CTASection from '@/components/home/CTASection';
import { SERVICES_LIST } from '@/constants/services';
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <div className="bg-bg-primary min-h-screen">
      
      {/* Hero */}
      <section className="px-6 lg:px-20 py-24 border-b border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <SectionLabel index="[02]" text="SYSTEM SPECIFICATION" />
          <h1 className="font-display font-extrabold text-[clamp(44px,7vw,96px)] tracking-tighter leading-[0.95] text-text-primary mb-6">
            Everything you need.
          </h1>
          <p className="font-body text-text-secondary text-lg max-w-[500px]">
            No suite of disconnected apps. One fully integrated enterprise intelligence layer.
          </p>
        </div>
      </section>

      {/* Detailed Grid */}
      <section className="px-6 lg:px-20 py-20">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {SERVICES_LIST.map((service) => (
            <div 
              key={service.id}
              className="bg-bg-secondary border border-white/5 rounded-lg p-10 flex flex-col justify-between h-[360px]"
            >
              <div>
                <div className="font-mono text-xs text-text-muted mb-4">{`[${service.index}]`}</div>
                <h3 className="font-display text-2xl font-bold text-text-primary mb-4">{service.name}</h3>
                <p className="font-body text-text-secondary text-sm leading-relaxed mb-6">
                  Bespoke automated workflow mapping customized for agencies, developers, and brokers. Eliminates human handoffs and latency entirely.
                </p>
                <ul className="font-mono text-[11px] text-text-primary space-y-2">
                  <li>&rarr; 24/7 autonomous request execution</li>
                  <li>&rarr; Complete CRM synchronization & logging</li>
                </ul>
              </div>

              <Link 
                href="/contact" 
                className="font-body text-xs font-semibold tracking-wider text-accent-blue-light uppercase mt-6 hover:text-text-primary transition-colors"
              >
                INQUIRE &rarr;
              </Link>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
