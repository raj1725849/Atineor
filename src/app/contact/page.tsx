'use client';
import React, { useState } from 'react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F0F0F0] text-black min-h-screen pt-24 md:pt-32 pb-16 px-6 lg:px-20 transition-colors duration-500 relative select-none">
      
      {/* Editorial Header Staggered Grid */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-16 md:mb-24 relative">
        
        {/* Left Column (span 5) */}
        <div className="md:col-span-5 flex flex-col justify-between md:min-h-[440px]">
          <div>
            <h1 className="font-display font-extrabold text-[clamp(64px,11vw,140px)] tracking-tighter leading-[0.8] text-black select-none uppercase">
              Contact
            </h1>
          </div>
          
          <div className="flex flex-col gap-2 items-start font-mono text-xs text-neutral-500 mt-12 md:mt-0">
            <span className="text-[10px] tracking-widest text-neutral-400 uppercase mb-2">[CHANNELS]</span>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue transition-colors duration-300 font-bold uppercase">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue transition-colors duration-300 font-bold uppercase">LinkedIn</a>
            <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="hover:text-accent-blue transition-colors duration-300 font-bold uppercase">Behance</a>
            <div className="h-[1px] w-8 bg-neutral-300 my-2" />
            <a href="mailto:hello@atineor.com" className="hover:text-accent-blue transition-colors duration-300 font-bold">hello@atineor.com</a>
          </div>
        </div>

        {/* Middle Column (span 4) */}
        <div className="md:col-span-4 flex flex-col gap-12">
          <div className="font-body text-neutral-600 text-sm leading-relaxed max-w-[320px] text-justify">
            Looking to eliminate manual bottlenecks? Eager to collaborate on building next-generation intelligent business systems.
          </div>
          
          {/* Horizontal Video Card */}
          <div className="relative border border-neutral-300/60 bg-neutral-100/50 overflow-hidden w-full aspect-[4/3] max-w-[360px] shadow-sm mx-auto md:mx-0">
            <video 
              src="/refrence asset/refreence 1.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-accent-blue/5 mix-blend-color pointer-events-none" />
            
            {/* Plus signs in corners */}
            <span className="absolute top-2 left-2 text-neutral-400 font-mono text-[10px] font-semibold select-none">+</span>
            <span className="absolute top-2 right-2 text-neutral-400 font-mono text-[10px] font-semibold select-none">+</span>
            <span className="absolute bottom-2 left-2 text-neutral-400 font-mono text-[10px] font-semibold select-none">+</span>
            <span className="absolute bottom-2 right-2 text-neutral-400 font-mono text-[10px] font-semibold select-none">+</span>
          </div>
        </div>

        {/* Right Column (span 3) */}
        <div className="md:col-span-3 flex flex-col items-center md:items-end justify-between md:min-h-[440px]">
          {/* Vertical Video Card */}
          <div className="relative border border-neutral-300/60 bg-neutral-100/50 overflow-hidden w-full aspect-[3/4] max-w-[280px] shadow-sm mb-12 md:mb-0">
            <video 
              src="/refrence asset/refreence 1.mp4" 
              autoPlay 
              loop 
              muted 
              playsInline 
              className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-accent-blue/5 mix-blend-color pointer-events-none" />
            
            {/* Plus signs in corners */}
            <span className="absolute top-2 left-2 text-neutral-400 font-mono text-[10px] font-semibold select-none">+</span>
            <span className="absolute top-2 right-2 text-neutral-400 font-mono text-[10px] font-semibold select-none">+</span>
            <span className="absolute bottom-2 left-2 text-neutral-400 font-mono text-[10px] font-semibold select-none">+</span>
            <span className="absolute bottom-2 right-2 text-neutral-400 font-mono text-[10px] font-semibold select-none">+</span>
          </div>

          <div className="font-body text-neutral-600 text-sm leading-relaxed max-w-[280px] md:text-right text-justify">
            We deploy intelligent systems worldwide, supporting ambitious projects and enterprise collaborations.
          </div>
        </div>

      </div>

      {/* Divider line */}
      <div className="w-full h-[1px] bg-neutral-300/60 mb-20 max-w-[1440px] mx-auto" />

      {/* Form Section */}
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 pb-24">
        
        {/* Form Section Header (Left span 5) */}
        <div className="lg:col-span-5 flex flex-col justify-start">
          <div className="flex items-center gap-4 text-xs font-mono tracking-widest uppercase text-neutral-400 mb-6">
            <div className="w-8 h-[1px] bg-neutral-300" />
            <span>[02] INITIATE A PROJECT</span>
          </div>
          <h3 className="font-display font-bold text-3xl text-black leading-tight max-w-[320px]">
            Tell us about your automation needs.
          </h3>
        </div>

        {/* Form Form (Right span 7) */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="flex flex-col items-center justify-center text-center py-16 bg-neutral-200/40 border border-neutral-300/60 rounded p-8">
              <span className="font-mono text-xs text-accent-blue tracking-widest uppercase mb-4">[MESSAGE SENT]</span>
              <h4 className="font-display text-2xl font-bold mb-4 text-black">Inquiry Received.</h4>
              <p className="font-body text-neutral-500 text-sm">We will review your requirements and reach out within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-10 font-body">
              
              {/* Name input */}
              <div className="relative group">
                <input 
                  type="text" 
                  required 
                  placeholder="YOUR NAME *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent border-b border-neutral-300 py-4 text-lg text-black focus:border-accent-blue focus:outline-none transition-colors duration-300 uppercase placeholder:text-neutral-400 font-medium"
                />
              </div>

              {/* Company input */}
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="YOUR COMPANY"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full bg-transparent border-b border-neutral-300 py-4 text-lg text-black focus:border-accent-blue focus:outline-none transition-colors duration-300 uppercase placeholder:text-neutral-400 font-medium"
                />
              </div>

              {/* Email input */}
              <div className="relative group">
                <input 
                  type="email" 
                  required 
                  placeholder="YOUR EMAIL *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent border-b border-neutral-300 py-4 text-lg text-black focus:border-accent-blue focus:outline-none transition-colors duration-300 uppercase placeholder:text-neutral-400 font-medium"
                />
              </div>

              {/* Message / Requirements input */}
              <div className="relative group">
                <textarea 
                  required 
                  rows={4}
                  placeholder="WHAT PROCESSES WOULD YOU LIKE AUTOMATED? *"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-transparent border-b border-neutral-300 py-4 text-lg text-black focus:border-accent-blue focus:outline-none transition-colors duration-300 uppercase placeholder:text-neutral-400 font-medium resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="mt-4">
                <button 
                  type="submit"
                  className="inline-block bg-black hover:bg-accent-blue text-white font-body text-xs font-semibold tracking-wider uppercase px-8 py-5 rounded transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.98] cursor-pointer"
                >
                  Send Message &rarr;
                </button>
              </div>

            </form>
          )}
        </div>

      </div>

    </div>
  );
}

