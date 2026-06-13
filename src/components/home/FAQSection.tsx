'use client';
import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Plus } from 'lucide-react';

const FAQ_DATA = [
  {
    id: '01',
    question: "How do you integrate AI into our existing business systems?",
    answer: "We don't believe in generic AI wrappers. We analyze your operational bottlenecks and deploy custom LLM workflows and machine learning models that integrate directly into your CRM, lead management, and communication tools."
  },
  {
    id: '02',
    question: "What does your automation process look like?",
    answer: "We start with a full operational audit. From there, we design bespoke automation pipelines using tools like Zapier, Make, and custom webhooks to eliminate manual data entry, automate follow-ups, and trigger real-time notifications."
  },
  {
    id: '03',
    question: "How do you approach web design and digital experiences?",
    answer: "We build cinematic, high-performance web experiences. Our design process fuses robust UI/UX principles with GSAP motion architecture and WebGL, ensuring your brand stands out while remaining hyper-optimized for conversions."
  },
  {
    id: '04',
    question: "What is your typical implementation timeline?",
    answer: "Most bespoke system integrations take between 2 to 4 weeks depending on complexity. We work in agile sprints, delivering functional prototypes early so you can test the automations in real-world scenarios."
  }
];

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const containerRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const iconRefs = useRef<{ [key: string]: SVGSVGElement | null }>({});

  const toggleAccordion = (id: string) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  useGSAP(() => {
    FAQ_DATA.forEach((item) => {
      const container = containerRefs.current[item.id];
      const icon = iconRefs.current[item.id];
      const isOpen = openId === item.id;

      if (container) {
        gsap.to(container, {
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
          duration: 0.5,
          ease: 'power3.inOut'
        });
      }

      if (icon) {
        gsap.to(icon, {
          rotation: isOpen ? 45 : 0,
          duration: 0.4,
          ease: 'power2.inOut'
        });
      }
    });
  }, { dependencies: [openId], scope: sectionRef });

  return (
    <section ref={sectionRef} className="bg-bg-primary px-6 lg:px-20 py-[120px] relative z-10 border-t border-white/5">
      <div className="max-w-[1000px] mx-auto">
        <div className="mb-16">
          <span className="font-mono text-xs text-text-muted tracking-widest uppercase mb-4 block">F.A.Q.</span>
          <h2 className="font-serif italic font-light text-[clamp(40px,6vw,80px)] tracking-tighter leading-none text-text-primary">
            Frequently Asked
            <br />
            <span className="font-bold not-italic">Questions</span>
          </h2>
        </div>

        <div className="flex flex-col border-t border-white/10">
          {FAQ_DATA.map((item) => (
            <div 
              key={item.id}
              className="border-b border-white/10 overflow-hidden group"
            >
              <button 
                onClick={() => toggleAccordion(item.id)}
                className="w-full py-8 flex items-center justify-between text-left focus:outline-none cursor-pointer"
              >
                <div className="flex items-center gap-6 md:gap-12 w-full pr-8">
                  <span className="font-mono text-sm text-text-muted">{item.id}</span>
                  <h3 className="font-display text-xl md:text-3xl font-bold text-text-secondary group-hover:text-text-primary transition-colors duration-300">
                    {item.question}
                  </h3>
                </div>
                <div className="flex-shrink-0 text-text-muted group-hover:text-accent-blue transition-colors duration-300">
                  <Plus 
                    ref={(el) => { iconRefs.current[item.id] = el; }}
                    size={28} 
                    strokeWidth={1.5}
                  />
                </div>
              </button>

              <div 
                ref={(el) => { containerRefs.current[item.id] = el; }}
                className="overflow-hidden"
                style={{ height: 0, opacity: 0 }}
              >
                <div className="pl-[42px] md:pl-[68px] pr-4 pb-8 max-w-[800px]">
                  <p className="font-body text-text-secondary text-sm md:text-base leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
