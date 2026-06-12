'use client';
import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-bg-primary border-t border-white/5 px-6 lg:px-20 pt-20 pb-10 font-body text-sm text-text-secondary">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        <div>
          <div className="font-display text-lg font-extrabold tracking-[0.15em] text-text-primary mb-4">
            ATINEOR
          </div>
          <p className="mb-8">Intelligent Business Systems.</p>
          <div className="font-mono text-[11px] text-text-muted tracking-widest uppercase">
            BASED IN INDIA. OPERATING GLOBALLY.
          </div>
        </div>

        <div>
          <div className="font-mono text-[11px] text-text-muted tracking-widest uppercase mb-6">SERVICES</div>
          <div className="flex flex-col gap-3">
            <Link href="/services" className="hover:text-text-primary transition-colors">AI Automation</Link>
            <Link href="/services" className="hover:text-text-primary transition-colors">CRM Systems</Link>
            <Link href="/services" className="hover:text-text-primary transition-colors">WhatsApp Bots</Link>
            <Link href="/services" className="hover:text-text-primary transition-colors">Voice Agents</Link>
            <Link href="/services" className="hover:text-text-primary transition-colors">Website Design</Link>
          </div>
        </div>

        <div>
          <div className="font-mono text-[11px] text-text-muted tracking-widest uppercase mb-6">COMPANY</div>
          <div className="flex flex-col gap-3">
            <Link href="/about" className="hover:text-text-primary transition-colors">About</Link>
            <Link href="/work" className="hover:text-text-primary transition-colors">Work</Link>
            <Link href="/about" className="hover:text-text-primary transition-colors">Process</Link>
            <Link href="/contact" className="hover:text-text-primary transition-colors">Contact</Link>
          </div>
        </div>

        <div>
          <div className="font-mono text-[11px] text-text-muted tracking-widest uppercase mb-6">CONTACT</div>
          <p className="mb-2">hello@atineor.com</p>
          <p className="mb-6">WhatsApp: +91 XXXXXXXXXX</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-text-primary transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-text-primary transition-colors">Instagram</a>
            <a href="#" className="hover:text-text-primary transition-colors">Twitter</a>
          </div>
        </div>

      </div>

      <div className="max-w-[1440px] mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 font-mono text-[11px] text-text-muted">
        <span>© 2025 ATINEOR. ALL RIGHTS RESERVED.</span>
        <span>CRAFTED WITH INTENTION.</span>
      </div>
    </footer>
  );
}
