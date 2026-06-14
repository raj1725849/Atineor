'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import MagneticButton from '../ui/MagneticButton';
import { Menu, X } from 'lucide-react';
import gsap from 'gsap';

export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to('.mobile-link-item', {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.1
      });
    } else {
      document.body.style.overflow = '';
      gsap.to('.mobile-link-item', {
        y: '100%',
        opacity: 0,
        duration: 0.3,
        ease: 'power3.in'
      });
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Services', href: '/services' },
    { name: 'Work', href: '/work' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const isContactPage = pathname === '/contact';

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full h-[72px] z-[1000] flex items-center justify-between px-6 lg:px-20 transition-all duration-500 ${
          scrolled 
            ? 'bg-bg-primary/90 backdrop-blur-md border-b border-white/5' 
            : 'bg-transparent'
        }`}
        style={isContactPage ? { backgroundColor: scrolled ? 'rgba(240,240,240,0.9)' : 'transparent', borderBottomColor: scrolled ? 'rgba(0,0,0,0.06)' : 'transparent' } : {}}
      >
        <Link href="/" className={`font-display text-lg font-extrabold tracking-[0.15em] ${isContactPage ? 'text-black' : 'text-text-primary'}`}>
          ATINEOR
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className={`font-body text-xs tracking-widest uppercase relative pb-1 transition-colors duration-200 ${
                pathname === link.href 
                  ? (isContactPage ? 'text-black font-medium' : 'text-text-primary') 
                  : (isContactPage ? 'text-neutral-500 hover:text-black' : 'text-text-secondary hover:text-text-primary')
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <MagneticButton>
            <Link 
              href="/contact"
              className="inline-block bg-gradient-to-r from-accent-blue to-accent-blue/80 hover:scale-[1.02] text-white font-body text-xs font-semibold tracking-wider uppercase px-6 py-3 rounded border border-accent-blue/30 shadow-md transition-all duration-300"
            >
              BOOK A CALL &rarr;
            </Link>
          </MagneticButton>
        </div>

        {/* Mobile Hamburger toggle */}
        <button 
          className={`md:hidden p-2 ${isContactPage ? 'text-black' : 'text-text-primary'}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div 
        className={`fixed inset-0 bg-bg-primary z-[2000] flex flex-col justify-center px-10 transition-opacity duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <button className="absolute top-6 right-6 text-text-primary" onClick={() => setIsOpen(false)}>
          <X size={32} />
        </button>
        <div className="mobile-menu-links flex flex-col gap-6">
          {navLinks.map((link) => (
            <div key={link.name} className="overflow-hidden">
              <div className="mobile-link-item translate-y-[100%] opacity-0">
                <Link 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-4xl font-bold text-text-primary hover:text-accent-blue transition-colors duration-200 block"
                >
                  {link.name}
                </Link>
              </div>
            </div>
          ))}
          <div className="overflow-hidden mt-6">
            <div className="mobile-link-item translate-y-[100%] opacity-0">
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="inline-block bg-accent-blue text-white text-center font-body text-sm font-semibold tracking-wider uppercase px-6 py-4 rounded w-full"
              >
                BOOK A CALL &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
