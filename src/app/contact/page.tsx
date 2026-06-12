'use client';
import React, { useState } from 'react';
import ContactPanels from '@/components/canvas/ContactPanels';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F0F0F0] text-black min-h-screen py-16 px-6 lg:px-20 transition-colors duration-500 relative select-none">
      
      {/* Top Header Grid Section */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative mb-20">
        
        <div className="lg:col-span-8">
          <h1 className="font-display font-extrabold text-[clamp(44px,10vw,144px)] tracking-tighter leading-[0.85] text-black">
            Contact.
          </h1>
        </div>

        <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-start pt-6">
          <div className="max-w-[240px] font-body text-neutral-500 text-sm text-justify leading-relaxed">
            Looking to automate your business? Let's build something <span className="font-serif italic font-bold text-accent-blue">serious</span> together.
          </div>
          
          <div className="mt-8 hidden lg:block">
            <ContactPanels width="280px" height="180px" />
          </div>
        </div>

      </div>

      {/* Contact Links & Contact Form */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 pb-12">
        
        {/* Socials & Hello */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="flex flex-col gap-4">
            <a href="#" className="font-display text-xl lg:text-2xl font-bold hover:text-accent-blue transition-colors">LinkedIn</a>
            <a href="#" className="font-display text-xl lg:text-2xl font-bold hover:text-accent-blue transition-colors">Instagram</a>
            <a href="#" className="font-display text-xl lg:text-2xl font-bold hover:text-accent-blue transition-colors">Twitter / X</a>
          </div>
          
          <div className="mt-12">
            <span className="font-mono text-xs text-neutral-400 block mb-2">EMAIL</span>
            <a href="mailto:hello@atineor.com" className="font-body text-base hover:text-accent-blue transition-colors">hello@atineor.com</a>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7 bg-white/40 border border-neutral-300/40 rounded-lg p-10 shadow-sm">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <span className="font-mono text-xs text-accent-blue tracking-widest uppercase mb-4">[SUBMITTED]</span>
              <h3 className="font-display text-2xl font-bold mb-4">Message received.</h3>
              <p className="font-body text-neutral-500 text-sm">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 font-body">
              <div>
                <label className="font-mono text-[10px] text-neutral-500 tracking-wider uppercase mb-2 block">Name</label>
                <input 
                  type="text" 
                  required 
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-black/[0.04] border border-neutral-300 rounded px-4 py-3 text-sm focus:border-accent-blue focus:outline-none transition-colors"
                />
              </div>
              
              <div>
                <label className="font-mono text-[10px] text-neutral-500 tracking-wider uppercase mb-2 block">Company</label>
                <input 
                  type="text" 
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full bg-black/[0.04] border border-neutral-300 rounded px-4 py-3 text-sm focus:border-accent-blue focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] text-neutral-500 tracking-wider uppercase mb-2 block">Email</label>
                <input 
                  type="email" 
                  required 
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-black/[0.04] border border-neutral-300 rounded px-4 py-3 text-sm focus:border-accent-blue focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] text-neutral-500 tracking-wider uppercase mb-2 block">What do you need automated?</label>
                <textarea 
                  required 
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-black/[0.04] border border-neutral-300 rounded px-4 py-3 text-sm focus:border-accent-blue focus:outline-none transition-colors resize-none"
                />
              </div>

              <button 
                type="submit"
                className="bg-black hover:bg-accent-blue hover:scale-[1.01] text-white font-body text-xs font-semibold tracking-wider uppercase px-6 py-4 rounded transition-all duration-300 mt-4"
              >
                Send Message &rarr;
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
