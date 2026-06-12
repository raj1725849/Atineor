import React from 'react';
import Link from 'next/link';
import SectionLabel from '@/components/ui/SectionLabel';
import CTASection from '@/components/home/CTASection';

type Params = Promise<{ slug: string }>;

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;

  return (
    <div className="bg-bg-primary min-h-screen">
      <section className="px-6 lg:px-20 py-24 border-b border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <SectionLabel index="[CASE STUDY]" text="OUTCOMES & SYSTEMS" />
          <h1 className="font-display font-extrabold text-[clamp(40px,6vw,80px)] tracking-tighter leading-[0.95] text-text-primary mb-6 uppercase">
            {slug.replace('-', ' ')}
          </h1>
          <p className="font-body text-text-secondary text-lg max-w-[600px] leading-relaxed">
            Complete overhaul of client workflow systems, eliminating 90%+ administrative latency and optimizing automated bookings.
          </p>
        </div>
      </section>

      <section className="px-6 lg:px-20 py-20 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 font-body">
          
          <div className="lg:col-span-2">
            <h3 className="font-display text-xl font-bold text-text-primary mb-4">Implementation Scope</h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              We mapped out the clients key pain points in lead handoffs, automated triggers for agent assignment, and constructed a robust feedback loop.
            </p>
          </div>

          <div className="bg-bg-secondary border border-white/5 rounded-lg p-8 h-fit">
            <h4 className="font-mono text-xs text-text-muted uppercase mb-4">SYSTEM STATS</h4>
            <div className="space-y-4">
              <div>
                <div className="text-2xl font-display font-bold text-accent-blue-light">47s</div>
                <div className="text-xs text-text-secondary">Average Response Latency</div>
              </div>
              <div>
                <div className="text-2xl font-display font-bold text-text-primary">100%</div>
                <div className="text-xs text-text-secondary">Lead Delivery Logs Sync</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <CTASection />
    </div>
  );
}
