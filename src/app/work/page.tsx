import React from 'react';
import SectionLabel from '@/components/ui/SectionLabel';
import CTASection from '@/components/home/CTASection';
import { SERVICES_LIST } from '@/constants/services';
import { PORTFOLIO_PROJECTS } from '@/constants/projects';
import Link from 'next/link';

export default function WorkPage() {
  return (
    <div className="bg-bg-primary min-h-screen">
      
      {/* Title Header */}
      <section className="px-6 lg:px-20 py-24 border-b border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <SectionLabel index="[03]" text="OUR WORK" />
          <h1 className="font-display font-extrabold text-[clamp(44px,7vw,96px)] tracking-tighter leading-[0.95] text-text-primary mb-6">
            What we've built.
          </h1>
        </div>
      </section>

      {/* Portfolio Sections */}
      <section className="px-6 lg:px-20 py-20 flex flex-col gap-24">
        
        {/* Section 1: Intelligent Systems */}
        <div className="max-w-[1440px] mx-auto w-full">
          <SectionLabel index="[01]" text="INTELLIGENT SYSTEMS" />
          <h2 className="font-display font-extrabold text-[clamp(28px,5vw,56px)] tracking-tighter leading-none text-text-primary mb-12">
            Operations Automation.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES_LIST.map((service, idx) => (
              <Link 
                href={`/work/${service.id}`}
                key={service.id}
                className="bg-bg-secondary border border-white/5 rounded-lg overflow-hidden group hover:border-white/10 transition-colors flex flex-col"
              >
                <div className="h-60 bg-bg-tertiary flex items-center justify-center text-text-muted font-mono text-xs">
                  {`[CASE STUDY SCHEMATIC 0${idx+1}]`}
                </div>
                <div className="p-8 flex-grow">
                  <span className="font-mono text-[10px] text-text-muted uppercase block mb-2">{service.tags}</span>
                  <h3 className="font-display text-xl font-bold text-text-primary group-hover:text-accent-blue transition-colors">{service.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Section 2: Web Design & UI/UX */}
        <div className="max-w-[1440px] mx-auto w-full">
          <SectionLabel index="[02]" text="WEB DESIGN & UI/UX" />
          <h2 className="font-display font-extrabold text-[clamp(28px,5vw,56px)] tracking-tighter leading-none text-text-primary mb-12">
            Creative Web Projects.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO_PROJECTS.map((project) => (
              <a 
                href={project.url}
                key={project.id}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-bg-secondary border border-white/5 hover:border-accent-blue/30 rounded-lg overflow-hidden group flex flex-col transition-all duration-300 hover:shadow-lg hover:shadow-accent-blue/5"
              >
                {/* Visual Browser Mockup Frame */}
                <div className="relative aspect-[4/3] bg-bg-tertiary overflow-hidden flex flex-col">
                  {/* Browser Window Header */}
                  <div className="h-6 bg-[#0E0E10] border-b border-white/5 px-2 flex items-center justify-between">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500/60" />
                      <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/60" />
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500/60" />
                    </div>
                    <span className="font-mono text-[8px] text-text-muted truncate max-w-[150px]">
                      {project.url.replace('https://', '')}
                    </span>
                  </div>

                  {/* Screenshot Preview Image */}
                  <div className="flex-grow relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.name}
                      className="w-full h-full object-cover object-top grayscale-[20%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-accent-blue/5 mix-blend-color pointer-events-none" />
                  </div>

                  {/* Corner marks */}
                  <span className="absolute top-8 left-3 text-[8px] font-mono text-text-muted select-none">+</span>
                  <span className="absolute top-8 right-3 text-[8px] font-mono text-text-muted select-none">+</span>
                  <span className="absolute bottom-3 left-3 text-[8px] font-mono text-text-muted select-none">+</span>
                  <span className="absolute bottom-3 right-3 text-[8px] font-mono text-text-muted select-none">+</span>
                </div>

                {/* Info and Navigation details */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[9px] text-text-muted uppercase block mb-1">{project.category}</span>
                    <h3 className="font-display text-lg font-bold text-text-primary group-hover:text-accent-blue transition-colors">
                      {project.name}
                    </h3>
                  </div>
                  <div className="flex justify-between items-center mt-6 border-t border-white/5 pt-4">
                    <span className="font-mono text-xs text-text-muted">{project.year}</span>
                    <span className="font-mono text-[10px] text-accent-blue-light group-hover:underline flex items-center gap-1">
                      VISIT SITE &rarr;
                    </span>
                  </div>
                </div>

              </a>
            ))}
          </div>
        </div>

      </section>

      <CTASection />
    </div>
  );
}

