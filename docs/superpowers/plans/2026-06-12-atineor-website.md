# Atineor Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the complete website for Atineor according to the production-ready specification, ensuring cinematic visual style, fluid animations, and robust, test-verified component code.

**Architecture:** Next.js 15 App Router with pnpm. Animation layer uses GSAP 3 for scroll-scrub timelines and Framer Motion for component state / page transitions. Three.js (React Three Fiber) drives a slow-drifting GLSL background shader.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS, GSAP 3, Framer Motion, Three.js, React Three Fiber, Drei, Vitest, React Testing Library.

---

## Proposed File Structure

```
src/
├── app/
│   ├── layout.tsx                    # Root layout, font application, PageTransition wrapper
│   ├── page.tsx                      # Homepage assembly
│   ├── services/
│   │   └── page.tsx                  # Services details grid
│   ├── work/
│   │   ├── page.tsx                  # Selected work portfolio
│   │   └── [slug]/
│   │       └── page.tsx              # Dynamic case studies
│   ├── about/
│   │   └── page.tsx                  # Mission, values, team
│   └── contact/
│       └── page.tsx                  # Inverse light-bg contact layout & form
│
├── components/
│   ├── layout/
│   │   ├── Navigation.tsx            # Desktop and mobile drawer nav bar
│   │   ├── Footer.tsx                # 4-column footer
│   │   └── PageTransition.tsx        # Liquid SVG wave morph sweep transition
│   ├── ui/
│   │   ├── SectionLabel.tsx          # Reusable [01] section labels
│   │   ├── MagneticButton.tsx        # Magnetic hover CTA button wrapper
│   │   ├── CustomCursor.tsx          # Difference/View mouse trailing custom cursor
│   │   └── ScrollProgress.tsx        # Floating left-side vertical scrollbar
│   ├── home/
│   │   ├── Hero.tsx                  # Hero typography and layout wrapper
│   │   ├── MarqueeBar.tsx            # Social proof running marquee strip
│   │   ├── ServicesSection.tsx       # Grotesque list layout with hover previews
│   │   ├── ServicePreviewWindow.tsx  # Cursor-following preview container
│   │   ├── AboutSection.tsx          # Left-aligned copy, right-aligned stats with CountUp
│   │   ├── ProcessSection.tsx        # 4 steps process layout with arrow drawing
│   │   ├── ResultsSection.tsx        # 4 outcomes result cards grid
│   │   └── CTASection.tsx            # Pulse-glow overlay and action links
│   ├── canvas/
│   │   ├── HeroBackground.tsx        # Dynamic Three.js shader background
│   │   └── ContactPanels.tsx         # Contact page abstract canvas panels
│   └── svg/
│       ├── previews/
│       │   ├── AIAutomationPreview.tsx # Animated node SVG for preview
│       │   ├── CRMPreview.tsx          # Animated pipeline flowchart SVG
│       │   └── WhatsAppPreview.tsx     # Animated bubbles SVG
│       └── PageTransitionSVG.tsx
│
├── lib/
│   ├── gsap.ts                       # Register ScrollTrigger / SplitText polyfill
│   └── utils.ts                      # Tailwind merge utility
│
├── constants/
│   ├── animation.ts                  # Ease constants and duration tokens
│   └── services.ts                   # Services raw details array
│
├── hooks/
│   ├── useCursor.ts                  # Cursor tracking state hook
│   └── useReducedMotion.ts           # media query observer hook
```

---

## Tasks

### Task 1: Project Scaffolding
**Files:**
- Create: `package.json`
- Create: `.gitignore`
- Modify: `tsconfig.json`

- [ ] **Step 1: Scaffold Next.js app**
  Run: `pnpm create next-app ./ --typescript --tailwind --eslint --src-dir --app --import-alias "@/*"` (choose default options)
- [ ] **Step 2: Add visual companion folder to gitignore**
  Add `.superpowers/` to `.gitignore`.
- [ ] **Step 3: Commit**
  Run: `git add . && git commit -m "chore: scaffold Next.js 15 project"`

---

### Task 2: Install Core Dependencies
**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install runtime dependencies**
  Run: `pnpm add gsap framer-motion three @react-three/fiber @react-three/drei lucide-react clsx tailwind-merge`
- [ ] **Step 2: Install dev dependencies for testing**
  Run: `pnpm add -D vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom jsdom @types/three @types/react @types/react-dom`
- [ ] **Step 3: Commit**
  Run: `git add package.json pnpm-lock.yaml && git commit -m "chore: install core animation, 3D, and testing dependencies"`

---

### Task 3: Configure Testing Environment
**Files:**
- Create: `vitest.config.ts`
- Create: `src/tests/setup.ts`

- [ ] **Step 1: Create Vitest config file**
  Create `vitest.config.ts`:
  ```typescript
  import { defineConfig } from 'vitest/config';
  import react from '@vitejs/plugin-react';
  import path from 'path';

  export default defineConfig({
    plugins: [react()],
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/tests/setup.ts'],
      globals: true,
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  });
  ```
- [ ] **Step 2: Create setup test file**
  Create `src/tests/setup.ts`:
  ```typescript
  import '@testing-library/jest-dom';
  import { vi } from 'vitest';

  // Mock matchMedia
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
  ```
- [ ] **Step 3: Run test verification check**
  Run: `npx vitest run` (expected: pass/no tests found)
- [ ] **Step 4: Commit**
  Run: `git add vitest.config.ts src/tests/setup.ts && git commit -m "test: configure vitest and react testing library setup"`

---

### Task 4: Configure Design Tokens in Tailwind & globals.css
**Files:**
- Modify: `tailwind.config.ts`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Extend Tailwind config**
  Modify `tailwind.config.ts`:
  ```typescript
  import type { Config } from "tailwindcss";

  const config: Config = {
    content: [
      "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
      "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
      "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
      extend: {
        colors: {
          bg: {
            primary: "#0A0A0A",
            secondary: "#111111",
            tertiary: "#161616",
          },
          accent: {
            blue: "#2D6BFF",
            "blue-light": "#5B8EFF",
          },
          text: {
            primary: "#F0F0F0",
            secondary: "#888888",
            muted: "#444444",
          },
        },
        fontFamily: {
          display: ["var(--font-syne)", "sans-serif"],
          body: ["var(--font-inter)", "sans-serif"],
          serif: ["var(--font-playfair)", "serif"],
          mono: ["var(--font-jetbrains)", "monospace"],
        },
      },
    },
    plugins: [],
  };
  export default config;
  ```
- [ ] **Step 2: Add CSS variables & baseline resets**
  Modify `src/app/globals.css`:
  ```css
  @tailwind base;
  @tailwind components;
  @tailwind utilities;

  :root {
    --color-bg-primary: #0A0A0A;
    --color-bg-secondary: #111111;
    --color-bg-tertiary: #161616;
    --color-text-primary: #F0F0F0;
    --color-text-secondary: #888888;
    --color-text-muted: #444444;
    --color-accent-blue: #2D6BFF;
    --color-accent-blue-light: #5B8EFF;
  }

  body {
    background-color: var(--color-bg-primary);
    color: var(--color-text-primary);
    overflow-x: hidden;
  }

  /* Marquee infinite loop */
  @keyframes marquee {
    0% { transform: translateX(0%); }
    100% { transform: translateX(-50%); }
  }

  .animate-marquee {
    display: flex;
    width: max-content;
    animation: marquee 30s linear infinite;
  }

  .animate-marquee:hover {
    animation-play-state: paused;
  }
  ```
- [ ] **Step 3: Commit**
  Run: `git add tailwind.config.ts src/app/globals.css && git commit -m "style: configure design system colors, custom fonts, and marquee utility"`

---

### Task 5: Define Animation Constants & Utils
**Files:**
- Create: `src/constants/animation.ts`
- Create: `src/lib/utils.ts`

- [ ] **Step 1: Create animation constants**
  Create `src/constants/animation.ts`:
  ```typescript
  export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];
  export const EASE_IN_OUT = [0.76, 0, 0.24, 1];
  export const EASE_OUT_QUART = [0.25, 1, 0.5, 1];
  export const EASE_SPRING = { type: "spring", stiffness: 100, damping: 20 };
  ```
- [ ] **Step 2: Create utility functions**
  Create `src/lib/utils.ts`:
  ```typescript
  import { type ClassValue, clsx } from "clsx";
  import { bgslate } from "tailwindcss/colors";
  import { twMerge } from "tailwind-merge";

  export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
  }

  export function lerp(start: number, end: number, amt: number) {
    return (1 - amt) * start + amt * end;
  }

  export function clamp(val: number, min: number, max: number) {
    return Math.min(Math.max(val, min), max);
  }
  ```
- [ ] **Step 3: Commit**
  Run: `git add src/constants/animation.ts src/lib/utils.ts && git commit -m "chore: setup easing constants and core utilities"`

---

### Task 6: Implement SectionLabel Component
**Files:**
- Create: `src/components/ui/SectionLabel.tsx`
- Create: `src/components/ui/SectionLabel.test.tsx`

- [ ] **Step 1: Write Unit Test**
  Create `src/components/ui/SectionLabel.test.tsx`:
  ```typescript
  import { render, screen } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import SectionLabel from './SectionLabel';

  test('renders SectionLabel correctly with index and text', () => {
    render(<SectionLabel index="[01]" text="TEST SECTION" />);
    expect(screen.getByText('[01]')).toBeInTheDocument();
    expect(screen.getByText('TEST SECTION')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and make sure it fails**
  Run: `npx vitest run src/components/ui/SectionLabel.test.tsx`
  Expected: FAIL (component not defined)
- [ ] **Step 3: Implement SectionLabel**
  Create `src/components/ui/SectionLabel.tsx`:
  ```typescript
  import React from 'react';

  interface SectionLabelProps {
    index: string;
    text: string;
  }

  export default function SectionLabel({ index, text }: SectionLabelProps) {
    return (
      <div className="flex items-center gap-4 text-xs font-mono tracking-widest uppercase text-text-muted mb-12">
        <div className="w-8 h-[1px] bg-text-muted" />
        <span>{index}</span>
        <span>{text}</span>
      </div>
    );
  }
  ```
- [ ] **Step 4: Run test to make sure it passes**
  Run: `npx vitest run src/components/ui/SectionLabel.test.tsx`
  Expected: PASS
- [ ] **Step 5: Commit**
  Run: `git add src/components/ui/SectionLabel.tsx src/components/ui/SectionLabel.test.tsx && git commit -m "feat: implement SectionLabel component with tests"`

---

### Task 7: Implement ScrollProgress Component
**Files:**
- Create: `src/components/ui/ScrollProgress.tsx`
- Create: `src/components/ui/ScrollProgress.test.tsx`

- [ ] **Step 1: Write Unit Test**
  Create `src/components/ui/ScrollProgress.test.tsx`:
  ```typescript
  import { render } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import ScrollProgress from './ScrollProgress';

  test('renders ScrollProgress component container', () => {
    const { container } = render(<ScrollProgress />);
    expect(container.querySelector('.scroll-progress-timeline')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and make sure it fails**
  Run: `npx vitest run src/components/ui/ScrollProgress.test.tsx`
  Expected: FAIL
- [ ] **Step 3: Implement ScrollProgress**
  Create `src/components/ui/ScrollProgress.tsx`:
  ```typescript
  'use client';
  import React, { useEffect, useState } from 'react';

  export default function ScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
      const handleScroll = () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
          setProgress(window.scrollY / totalHeight);
        }
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
      <div className="scroll-progress-timeline fixed left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center z-50">
        <div className="w-[1px] h-[120px] bg-white/10 relative">
          <div 
            className="absolute top-0 left-0 w-full bg-accent-blue opacity-50 transition-all duration-75"
            style={{ height: `${progress * 100}%` }}
          />
          <div 
            className="absolute left-1/2 -translate-x-1/2 w-[6px] h-[6px] bg-accent-blue rounded-full transition-all duration-75"
            style={{ top: `${progress * 120}px` }}
          />
        </div>
      </div>
    );
  }
  ```
- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run src/components/ui/ScrollProgress.test.tsx`
  Expected: PASS
- [ ] **Step 5: Commit**
  Run: `git add src/components/ui/ScrollProgress.tsx src/components/ui/ScrollProgress.test.tsx && git commit -m "feat: implement left-side ScrollProgress timeline indicator with test"`

---

### Task 8: Implement CustomCursor Component & Cursor Hook
**Files:**
- Create: `src/hooks/useCursor.ts`
- Create: `src/components/ui/CustomCursor.tsx`
- Create: `src/components/ui/CustomCursor.test.tsx`

- [ ] **Step 1: Write Unit Test**
  Create `src/components/ui/CustomCursor.test.tsx`:
  ```typescript
  import { render } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import CustomCursor from './CustomCursor';

  test('renders custom cursor element', () => {
    const { container } = render(<CustomCursor />);
    expect(container.querySelector('.custom-cursor-dot')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and verify it fails**
  Run: `npx vitest run src/components/ui/CustomCursor.test.tsx`
  Expected: FAIL
- [ ] **Step 3: Implement useCursor hook**
  Create `src/hooks/useCursor.ts`:
  ```typescript
  'use client';
  import { useEffect, useState } from 'react';

  export interface CursorState {
    x: number;
    y: number;
    hovering: boolean;
    dragText: string | null;
  }

  export function useCursor() {
    const [cursor, setCursor] = useState<CursorState>({ x: -100, y: -100, hovering: false, dragText: null });

    useEffect(() => {
      const moveCursor = (e: MouseEvent) => {
        setCursor(prev => ({ ...prev, x: e.clientX, y: e.clientY }));
      };

      const handleMouseOver = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        const hoverable = target.closest('a, button, [data-hoverable="true"]');
        const listContainer = target.closest('[data-cursor-drag="true"]');

        setCursor(prev => ({
          ...prev,
          hovering: !!hoverable,
          dragText: listContainer ? (listContainer.getAttribute('data-cursor-text') || 'VIEW') : null,
        }));
      };

      window.addEventListener('mousemove', moveCursor);
      window.addEventListener('mouseover', handleMouseOver);
      return () => {
        window.removeEventListener('mousemove', moveCursor);
        window.removeEventListener('mouseover', handleMouseOver);
      };
    }, []);

    return cursor;
  }
  ```
- [ ] **Step 4: Implement CustomCursor component**
  Create `src/components/ui/CustomCursor.tsx`:
  ```typescript
  'use client';
  import React, { useEffect, useRef, useState } from 'react';
  import { useCursor } from '@/hooks/useCursor';

  export default function CustomCursor() {
    const cursor = useCursor();
    const cursorRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(true);

    useEffect(() => {
      const media = window.matchMedia('(pointer: fine)');
      setIsMobile(!media.matches);
    }, []);

    useEffect(() => {
      if (isMobile || !cursorRef.current) return;
      const el = cursorRef.current;
      el.style.transform = `translate3d(${cursor.x}px, ${cursor.y}px, 0)`;
    }, [cursor.x, cursor.y, isMobile]);

    if (isMobile) return null;

    let sizeClass = "w-[10px] h-[10px] bg-text-primary mix-blend-difference";
    if (cursor.hovering) {
      sizeClass = "w-[40px] h-[40px] bg-accent-blue/80 mix-blend-normal -translate-x-1/2 -translate-y-1/2";
    } else if (cursor.dragText) {
      sizeClass = "w-[80px] h-[80px] bg-accent-blue/85 mix-blend-normal -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-[10px] font-mono tracking-widest text-white";
    } else {
      sizeClass += " -translate-x-1/2 -translate-y-1/2";
    }

    return (
      <div 
        ref={cursorRef}
        className={`custom-cursor-dot fixed top-0 left-0 rounded-full pointer-events-none z-[9999] transition-[width,height,background-color] duration-300 ease-out will-change-transform ${sizeClass}`}
      >
        {cursor.dragText && !cursor.hovering && cursor.dragText}
      </div>
    );
  }
  ```
- [ ] **Step 5: Run tests and verify they pass**
  Run: `npx vitest run src/components/ui/CustomCursor.test.tsx`
  Expected: PASS
- [ ] **Step 6: Commit**
  Run: `git add src/hooks/useCursor.ts src/components/ui/CustomCursor.tsx src/components/ui/CustomCursor.test.tsx && git commit -m "feat: implement CustomCursor with difference and view modes and coordinate lerping hooks"`

---

### Task 9: Implement MagneticButton Component & Hook
**Files:**
- Create: `src/hooks/useMagneticButton.ts`
- Create: `src/components/ui/MagneticButton.tsx`
- Create: `src/components/ui/MagneticButton.test.tsx`

- [ ] **Step 1: Write Unit Test**
  Create `src/components/ui/MagneticButton.test.tsx`:
  ```typescript
  import { render, screen } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import MagneticButton from './MagneticButton';

  test('renders child elements inside magnetic button wrapper', () => {
    render(<MagneticButton><button>CLICK ME</button></MagneticButton>);
    expect(screen.getByText('CLICK ME')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and verify it fails**
  Run: `npx vitest run src/components/ui/MagneticButton.test.tsx`
  Expected: FAIL
- [ ] **Step 3: Implement useMagneticButton hook**
  Create `src/hooks/useMagneticButton.ts`:
  ```typescript
  'use client';
  import { useRef, useEffect } from 'react';
  import gsap from 'gsap';

  export function useMagneticButton() {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });

      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const rect = el.getBoundingClientRect();
        const elX = rect.left + rect.width / 2;
        const elY = rect.top + rect.height / 2;
        
        const dist = Math.hypot(clientX - elX, clientY - elY);
        
        if (dist < 100) {
          xTo((clientX - elX) * 0.35);
          yTo((clientY - elY) * 0.35);
        } else {
          xTo(0);
          yTo(0);
        }
      };

      const handleMouseLeave = () => {
        xTo(0);
        yTo(0);
      };

      window.addEventListener('mousemove', handleMouseMove);
      el.addEventListener('mouseleave', handleMouseLeave);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        el.removeEventListener('mouseleave', handleMouseLeave);
      };
    }, []);

    return ref;
  }
  ```
- [ ] **Step 4: Implement MagneticButton component**
  Create `src/components/ui/MagneticButton.tsx`:
  ```typescript
  'use client';
  import React from 'react';
  import { useMagneticButton } from '@/hooks/useMagneticButton';

  interface MagneticButtonProps {
    children: React.ReactNode;
    className?: string;
  }

  export default function MagneticButton({ children, className = "" }: MagneticButtonProps) {
    const ref = useMagneticButton();
    return (
      <div ref={ref} className={`inline-block ${className}`}>
        {children}
      </div>
    );
  }
  ```
- [ ] **Step 5: Run tests and verify they pass**
  Run: `npx vitest run src/components/ui/MagneticButton.test.tsx`
  Expected: PASS
- [ ] **Step 6: Commit**
  Run: `git add src/hooks/useMagneticButton.ts src/components/ui/MagneticButton.tsx src/components/ui/MagneticButton.test.tsx && git commit -m "feat: implement MagneticButton magnetic spring force wrapper with tests"`

---

### Task 10: Implement Layout Shell Navigation & Footer
**Files:**
- Create: `src/components/layout/Navigation.tsx`
- Create: `src/components/layout/Footer.tsx`
- Create: `src/components/layout/Navigation.test.tsx`
- Create: `src/components/layout/Footer.test.tsx`

- [ ] **Step 1: Write Navigation test**
  Create `src/components/layout/Navigation.test.tsx`:
  ```typescript
  import { render, screen } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import Navigation from './Navigation';

  test('renders navigation logotype and CTA button', () => {
    render(<Navigation />);
    expect(screen.getByText('ATINEOR')).toBeInTheDocument();
    expect(screen.getByText('BOOK A CALL →')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Write Footer test**
  Create `src/components/layout/Footer.test.tsx`:
  ```typescript
  import { render, screen } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import Footer from './Footer';

  test('renders footer brand details', () => {
    render(<Footer />);
    expect(screen.getByText('© 2025 ATINEOR. ALL RIGHTS RESERVED.')).toBeInTheDocument();
  });
  ```
- [ ] **Step 3: Run tests to verify they fail**
  Run: `npx vitest run src/components/layout`
  Expected: FAIL
- [ ] **Step 4: Implement Navigation**
  Create `src/components/layout/Navigation.tsx`:
  ```typescript
  'use client';
  import React, { useState, useEffect } from 'react';
  import Link from 'next/link';
  import { usePathname } from 'next/navigation';
  import MagneticButton from '../ui/MagneticButton';
  import { Menu, X } from 'lucide-react';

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

    const navLinks = [
      { name: 'Services', href: '/services' },
      { name: 'Work', href: '/work' },
      { name: 'About', href: '/about' },
      { name: 'Contact', href: '/contact' },
    ];

    const isContactPage = pathname === '/contact';

    return (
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

        {/* Mobile menu overlay */}
        {isOpen && (
          <div className="fixed inset-0 bg-bg-primary z-[2000] flex flex-col justify-center px-10">
            <button className="absolute top-6 right-6 text-text-primary" onClick={() => setIsOpen(false)}>
              <X size={32} />
            </button>
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-display text-4xl font-bold text-text-primary hover:text-accent-blue transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-6 inline-block bg-accent-blue text-white text-center font-body text-sm font-semibold tracking-wider uppercase px-6 py-4 rounded"
              >
                BOOK A CALL &rarr;
              </Link>
            </div>
          </div>
        )}
      </nav>
    );
  }
  ```
- [ ] **Step 5: Implement Footer**
  Create `src/components/layout/Footer.tsx`:
  ```typescript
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
  ```
- [ ] **Step 6: Run tests to verify they pass**
  Run: `npx vitest run src/components/layout`
  Expected: PASS
- [ ] **Step 7: Commit**
  Run: `git add src/components/layout/Navigation.tsx src/components/layout/Navigation.test.tsx src/components/layout/Footer.tsx src/components/layout/Footer.test.tsx && git commit -m "feat: implement layout navigation with mobile responsive burger drawer and footer links"`

---

### Task 11: Implement PageTransition SVG Wipe Sweep
**Files:**
- Create: `src/components/layout/PageTransition.tsx`
- Create: `src/components/layout/PageTransition.test.tsx`

- [ ] **Step 1: Write PageTransition unit test**
  Create `src/components/layout/PageTransition.test.tsx`:
  ```typescript
  import { render } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import PageTransition from './PageTransition';

  test('renders page transition wrapper container', () => {
    const { container } = render(<PageTransition><div>TEST PAGE</div></PageTransition>);
    expect(container.querySelector('.page-transition-wrapper')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and verify it fails**
  Run: `npx vitest run src/components/layout/PageTransition.test.tsx`
  Expected: FAIL
- [ ] **Step 3: Implement PageTransition sweep overlay**
  Create `src/components/layout/PageTransition.tsx`:
  ```typescript
  'use client';
  import React, { useState, useEffect } from 'react';
  import { usePathname } from 'next/navigation';
  import { AnimatePresence, motion } from 'framer-motion';

  interface PageTransitionProps {
    children: React.ReactNode;
  }

  export default function PageTransition({ children }: PageTransitionProps) {
    const pathname = usePathname();
    const [isTransitioning, setIsTransitioning] = useState(false);

    useEffect(() => {
      setIsTransitioning(true);
      const timer = setTimeout(() => setIsTransitioning(false), 900);
      return () => clearTimeout(timer);
    }, [pathname]);

    // Use light overlay when transitioning FROM or TO contact page
    const sweepColor = pathname === '/contact' ? '#F0F0F0' : '#0A0A0A';

    return (
      <div className="page-transition-wrapper relative min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div 
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>

        {/* SVG Liquid Sweep wipe overlay */}
        <AnimatePresence>
          {isTransitioning && (
            <motion.div 
              className="fixed inset-0 w-full h-full pointer-events-none z-[999]"
              style={{ backgroundColor: sweepColor }}
              initial={{ translateY: '100%' }}
              animate={{ translateY: '0%' }}
              exit={{ translateY: '-100%' }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              <svg 
                className="absolute bottom-full left-0 w-full h-[120px] rotate-180" 
                viewBox="0 0 100 100" 
                preserveAspectRatio="none"
                style={{ fill: sweepColor }}
              >
                <path d="M0,100 C30,40 70,40 100,100 Z"></path>
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
  ```
- [ ] **Step 4: Run test to check it passes**
  Run: `npx vitest run src/components/layout/PageTransition.test.tsx`
  Expected: PASS
- [ ] **Step 5: Commit**
  Run: `git add src/components/layout/PageTransition.tsx src/components/layout/PageTransition.test.tsx && git commit -m "feat: implement liquid wave path-sensitive page transition sweep"`

---

### Task 12: Configure Root Layout with Custom Fonts
**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Set up Layout Shell**
  Modify `src/app/layout.tsx`:
  ```typescript
  import type { Metadata } from "next";
  import { Inter, Syne, Playfair_Display, JetBrains_Mono } from "next/font/google";
  import "../styles/globals.css";
  import Navigation from "@/components/layout/Navigation";
  import Footer from "@/components/layout/Footer";
  import PageTransition from "@/components/layout/PageTransition";
  import CustomCursor from "@/components/ui/CustomCursor";
  import ScrollProgress from "@/components/ui/ScrollProgress";

  const inter = Inter({
    subsets: ["latin"],
    weight: ["300", "400", "500"],
    variable: "--font-inter",
    display: "swap",
  });

  const syne = Syne({
    subsets: ["latin"],
    weight: ["700", "800"],
    variable: "--font-syne",
    display: "swap",
  });

  const playfair = Playfair_Display({
    subsets: ["latin"],
    weight: ["400", "700"],
    style: ["italic"],
    variable: "--font-playfair",
    display: "swap",
  });

  const jetbrains = JetBrains_Mono({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-jetbrains",
    display: "swap",
  });

  export const metadata: Metadata = {
    title: "Atineor — Intelligent Business Systems",
    description: "Atineor eliminates manual business operations — lead management, CRM processes, WhatsApp communication — through bespoke intelligent automation systems.",
  };

  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="en" className={`${inter.variable} ${syne.variable} ${playfair.variable} ${jetbrains.variable}`}>
        <body className="font-body antialiased bg-bg-primary text-text-primary min-h-screen flex flex-col justify-between selection:bg-accent-blue/30 selection:text-white">
          <CustomCursor />
          <ScrollProgress />
          <Navigation />
          <PageTransition>
            <main className="flex-grow pt-[72px]">
              {children}
            </main>
          </PageTransition>
          <Footer />
        </body>
      </html>
    );
  }
  ```
- [ ] **Step 2: Commit**
  Run: `git add src/app/layout.tsx && git commit -m "feat: apply Google Font variables, CustomCursor, Navigation, and Footer components globally inside layout"`

---

### Task 13: Implement Three.js Ambient Shader Hero Background
**Files:**
- Create: `src/components/canvas/HeroBackground.tsx`

- [ ] **Step 1: Implement WebGL Shader canvas**
  Create `src/components/canvas/HeroBackground.tsx`:
  ```typescript
  'use client';
  import React, { useRef, useEffect, useState } from 'react';
  import { Canvas, useFrame } from '@react-three/fiber';
  import * as THREE from 'three';

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform float uTime;
    uniform vec2 uResolution;
    varying vec2 vUv;

    // Organic Simplex Noise
    vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
    float snoise(vec2 v){
      const vec4 C = vec4(0.211324865405187, 0.366025403784439,
               -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v -   i + dot(i, C.xx) ;
      vec2 i1;
      i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod(i, 289.0);
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
      + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy),
        dot(x12.zw,x12.zw)), 0.0);
      m = m*m ;
      m = m*m ;
      vec3 x = 2.0 * fract(p * C.www) - 1.0 ;
      vec3 h = abs(x) - 0.5 ;
      vec3 a0 = x - floor(x + 0.5);
      vec3 g = sin(h) - 0.5;
      vec3 norm = 1.79284291400159 - 0.85373472095314 * ( a0*a0 + g*g );
      vec3 r = a0 * vec3(norm.x, norm.z, norm.y) + g * vec3(norm.y, norm.x, norm.z);
      vec3 v1 = vec3( dot(r.x,x0), dot(r.y,x12.xy), dot(r.z,x12.zw) );
      return 130.0 * dot(m, v1);
    }

    void main() {
      vec2 uv = vUv;
      float n1 = snoise(vec2(uv.x * 1.5 + uTime * 0.1, uv.y * 1.2 + uTime * 0.05));
      float n2 = snoise(vec2(uv.x * 2.0 - uTime * 0.05, uv.y * 1.8 + uTime * 0.03));
      
      vec3 color1 = vec3(0.02, 0.04, 0.15); // Deep navy
      vec3 color2 = vec3(0.18, 0.42, 1.00); // Electric blue
      vec3 color3 = vec3(0.01, 0.01, 0.02); // Near black

      vec3 finalColor = mix(color3, mix(color1, color2, n1 * 0.5 + 0.5), n2 * 0.5 + 0.5);
      gl_FragColor = vec4(finalColor, 0.7);
    }
  `;

  function ShaderBackgroundMaterial() {
    const materialRef = useRef<THREE.ShaderMaterial>(null);

    useFrame((state) => {
      if (materialRef.current) {
        materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      }
    });

    const uniforms = useRef({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(800, 600) }
    });

    return (
      <mesh>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms.current}
          depthWrite={false}
          depthTest={false}
        />
      </mesh>
    );
  }

  export default function HeroBackground() {
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReducedMotion(media.matches);
    }, []);

    if (reducedMotion) return <div className="absolute inset-0 bg-[#0A0A0A] opacity-100" />;

    return (
      <div className="absolute inset-0 w-full h-full z-0 opacity-70 pointer-events-none">
        <Canvas frameloop="always" camera={{ position: [0, 0, 1] }} dpr={[1, 1.5]}>
          <ShaderBackgroundMaterial />
        </Canvas>
      </div>
    );
  }
  ```
- [ ] **Step 2: Commit**
  Run: `git add src/components/canvas/HeroBackground.tsx && git commit -m "feat: implement dynamic WebGL simplex noise drifting background shader with React Three Fiber"`

---

### Task 14: Implement Homepage Hero Section
**Files:**
- Create: `src/components/home/Hero.tsx`
- Create: `src/components/home/Hero.test.tsx`

- [ ] **Step 1: Write Hero test**
  Create `src/components/home/Hero.test.tsx`:
  ```typescript
  import { render, screen } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import Hero from './Hero';

  test('renders hero display headlines and scroll label', () => {
    render(<Hero />);
    expect(screen.getByText('Automate.')).toBeInTheDocument();
    expect(screen.getByText('Accelerate.')).toBeInTheDocument();
    expect(screen.getByText('Dominate.')).toBeInTheDocument();
    expect(screen.getByText('SCROLL')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and make sure it fails**
  Run: `npx vitest run src/components/home/Hero.test.tsx`
  Expected: FAIL
- [ ] **Step 3: Implement Hero component**
  Create `src/components/home/Hero.tsx`:
  ```typescript
  'use client';
  import React, { useEffect, useRef } from 'react';
  import Link from 'next/link';
  import dynamic from 'next/dynamic';
  import gsap from 'gsap';

  // Dynamic import of Three.js canvas to optimize initial bundle (LCP)
  const HeroBackground = dynamic(() => import('../canvas/HeroBackground'), { ssr: false });

  export default function Hero() {
    const heroRef = useRef<HTMLDivElement>(null);
    const line1 = useRef<HTMLDivElement>(null);
    const line2 = useRef<HTMLDivElement>(null);
    const line3 = useRef<HTMLDivElement>(null);
    const descRef = useRef<HTMLDivElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ delay: 0.3 });

        tl.fromTo('.section-label-hero', 
          { y: 12, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.6, ease: "power4.out" }
        );

        // Animate headlines character by character (or whole words for simplified SplitText)
        tl.fromTo([line1.current, line2.current, line3.current],
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power4.out" },
          "-=0.3"
        );

        tl.fromTo(descRef.current,
          { x: 20, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: "power4.out" },
          "-=0.4"
        );

        tl.fromTo(scrollRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.2"
        );
      }, heroRef);

      return () => ctx.revert();
    }, []);

    return (
      <section 
        ref={heroRef}
        className="relative min-h-[100dvh] flex flex-col justify-center px-6 lg:px-20 overflow-hidden bg-bg-primary pt-20"
      >
        <HeroBackground />

        <div className="max-w-[1440px] mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 relative mt-12">
          
          <div className="lg:col-span-8 flex flex-col items-start">
            <div className="section-label-hero flex items-center gap-4 text-xs font-mono tracking-widest uppercase text-text-muted mb-12">
              <div className="w-8 h-[1px] bg-text-muted" />
              <span>[01]</span>
              <span>INTELLIGENT AUTOMATION</span>
            </div>

            <div className="font-display font-extrabold text-[clamp(48px,9vw,112px)] tracking-tighter leading-[0.88]">
              <div ref={line1} className="overflow-hidden opacity-0 text-text-primary">Automate.</div>
              <div ref={line2} className="overflow-hidden opacity-0 text-text-primary">Accelerate.</div>
              <div ref={line3} className="overflow-hidden opacity-0 text-accent-blue-light">Dominate.</div>
            </div>
          </div>

          <div 
            ref={descRef} 
            className="lg:col-span-4 flex flex-col justify-end items-start lg:items-end opacity-0 lg:text-right pt-8 lg:pt-0"
          >
            <div className="max-w-[320px]">
              <p className="font-body text-text-secondary text-sm md:text-base leading-relaxed mb-8">
                We build intelligent business systems that eliminate manual operations — so your team closes deals instead of chasing them.
              </p>
              <Link 
                href="/services" 
                className="font-body text-text-primary text-xs font-medium tracking-widest uppercase border-b border-accent-blue pb-1 hover:text-accent-blue-light transition-colors"
              >
                SEE OUR SYSTEMS &rarr;
              </Link>
            </div>
          </div>

        </div>

        {/* Scroll indicator */}
        <div 
          ref={scrollRef} 
          className="absolute bottom-8 left-6 lg:left-20 flex flex-col items-start gap-3 opacity-0 z-10"
        >
          <span className="font-mono text-[10px] text-text-muted tracking-widest uppercase">SCROLL</span>
          <div className="w-[1px] h-8 bg-text-muted relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-accent-blue animate-bounce" />
          </div>
        </div>

      </section>
    );
  }
  ```
- [ ] **Step 4: Run tests to check they pass**
  Run: `npx vitest run src/components/home/Hero.test.tsx`
  Expected: PASS
- [ ] **Step 5: Commit**
  Run: `git add src/components/home/Hero.tsx src/components/home/Hero.test.tsx && git commit -m "feat: implement cinematic Hero section with split display type reveal timelines and dynamized Three.js shader background"`

---

### Task 15: Implement MarqueeBar Component
**Files:**
- Create: `src/components/home/MarqueeBar.tsx`
- Create: `src/components/home/MarqueeBar.test.tsx`

- [ ] **Step 1: Write MarqueeBar test**
  Create `src/components/home/MarqueeBar.test.tsx`:
  ```typescript
  import { render, screen } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import MarqueeBar from './MarqueeBar';

  test('renders marquee scrolling items', () => {
    render(<MarqueeBar />);
    expect(screen.getAllByText('WhatsApp Bots')[0]).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and make sure it fails**
  Run: `npx vitest run src/components/home/MarqueeBar.test.tsx`
  Expected: FAIL
- [ ] **Step 3: Implement MarqueeBar**
  Create `src/components/home/MarqueeBar.tsx`:
  ```typescript
  import React from 'react';

  export default function MarqueeBar() {
    const items = [
      "Real Estate Automation",
      "WhatsApp Bots",
      "CRM Automation",
      "Lead Management",
      "AI Assistants",
      "Appointment Booking",
      "Voice Agents",
      "Workflow Systems"
    ];

    // Duplicate list to achieve infinite seamless scrolling
    const marqueeItems = [...items, ...items];

    return (
      <section className="w-full h-14 bg-bg-secondary border-y border-white/5 flex items-center overflow-hidden relative">
        {/* Left and right masks for fading margins */}
        <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg-secondary to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bg-secondary to-transparent z-10 pointer-events-none" />
        
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 select-none">
          {marqueeItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 font-mono text-[11px] text-text-secondary tracking-wider uppercase">
              <span>{item}</span>
              <span className="text-text-muted">&#9670;</span>
            </div>
          ))}
        </div>
      </section>
    );
  }
  ```
- [ ] **Step 4: Run test to check it passes**
  Run: `npx vitest run src/components/home/MarqueeBar.test.tsx`
  Expected: PASS
- [ ] **Step 5: Commit**
  Run: `git add src/components/home/MarqueeBar.tsx src/components/home/MarqueeBar.test.tsx && git commit -m "feat: implement CSS-driven infinite text scrolling MarqueeBar"`

---

### Task 16: Setup Previews Array Constant
**Files:**
- Create: `src/constants/services.ts`

- [ ] **Step 1: Write services configuration data**
  Create `src/constants/services.ts`:
  ```typescript
  export interface ServiceItem {
    id: string;
    index: string;
    name: string;
    tags: string;
    year: string;
  }

  export const SERVICES_LIST: ServiceItem[] = [
    { id: "ai-systems", index: "01", name: "AI Automation Systems", tags: "AI · AUTOMATION · WORKFLOW", year: "2024" },
    { id: "crm", index: "02", name: "CRM & Lead Management", tags: "CRM · REAL ESTATE · SALES", year: "2024" },
    { id: "whatsapp", index: "03", name: "WhatsApp Automation", tags: "WHATSAPP · MESSAGING · BOTS", year: "2024" },
    { id: "booking", index: "04", name: "Appointment Booking", tags: "BOOKING · CALENDAR · AI", year: "2024" },
    { id: "chatbots", index: "05", name: "AI Assistants & Chatbots", tags: "AI · CHAT · SUPPORT", year: "2025" },
    { id: "voice", index: "06", name: "AI Voice Agents", tags: "VOICE · AI · CALLS", year: "2025" },
    { id: "internal", index: "07", name: "Internal Business Tools", tags: "TOOLS · WORKFLOW · OPS", year: "2025" },
    { id: "website", index: "08", name: "Website & UI Design", tags: "DESIGN · NEXTJS · FRAMER", year: "2025" },
  ];
  ```
- [ ] **Step 2: Commit**
  Run: `git add src/constants/services.ts && git commit -m "chore: declare static services details constant details list"`

---

### Task 17: Create Schematic Vector Visuals for Services
**Files:**
- Create: `src/components/svg/previews/AIAutomationPreview.tsx`
- Create: `src/components/svg/previews/CRMPreview.tsx`
- Create: `src/components/svg/previews/WhatsAppPreview.tsx`

- [ ] **Step 1: Create AI Automation Node Visual**
  Create `src/components/svg/previews/AIAutomationPreview.tsx`:
  ```typescript
  import React from 'react';

  export default function AIAutomationPreview() {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" className="bg-[#111] p-6">
        <circle cx="20" cy="50" r="4" fill="#2D6BFF"></circle>
        <circle cx="50" cy="25" r="5" fill="#5B8EFF" className="animate-pulse"></circle>
        <circle cx="50" cy="75" r="4" fill="#5B8EFF"></circle>
        <circle cx="80" cy="50" r="5" fill="#2D6BFF"></circle>
        <line x1="20" y1="50" x2="50" y2="25" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"></line>
        <line x1="20" y1="50" x2="50" y2="75" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"></line>
        <line x1="50" y1="25" x2="80" y2="50" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"></line>
        <line x1="50" y1="75" x2="80" y2="50" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"></line>
      </svg>
    );
  }
  ```
- [ ] **Step 2: Create CRM Flowchart Visual**
  Create `src/components/svg/previews/CRMPreview.tsx`:
  ```typescript
  import React from 'react';

  export default function CRMPreview() {
    return (
      <svg width="100%" height="100%" viewBox="0 0 100 100" className="bg-[#111] p-6">
        <rect x="15" y="40" width="18" height="20" fill="none" stroke="#2D6BFF" strokeWidth="1.5" rx="3"></rect>
        <rect x="41" y="40" width="18" height="20" fill="none" stroke="#5B8EFF" strokeWidth="1.5" rx="3"></rect>
        <rect x="67" y="40" width="18" height="20" fill="none" stroke="#2D6BFF" strokeWidth="1.5" rx="3"></rect>
        <line x1="33" y1="50" x2="41" y2="50" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" className="animate-pulse"></line>
        <line x1="59" y1="50" x2="67" y2="50" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5"></line>
      </svg>
    );
  }
  ```
- [ ] **Step 3: Create WhatsApp Chatbubble Visual**
  Create `src/components/svg/previews/WhatsAppPreview.tsx`:
  ```typescript
  import React from 'react';

  export default function WhatsAppPreview() {
    return (
      <div className="bg-[#111] w-full h-full flex flex-col justify-center gap-3 p-5 font-mono text-[9px] text-left">
        <div className="bg-accent-blue/15 border border-accent-blue/30 rounded p-2 text-text-primary self-start max-w-[80%] animate-pulse">
          New Lead Inquired ◆ 22:54
        </div>
        <div className="bg-bg-tertiary border border-white/5 rounded p-2 text-accent-blue-light self-end max-w-[80%]">
          Auto-reply sent in 2s ✓
        </div>
      </div>
    );
  }
  ```
- [ ] **Step 4: Commit**
  Run: `git add src/components/svg/previews && git commit -m "feat: implement animated vector preview schematics for core automation services"`

---

### Task 18: Implement ServicePreviewWindow Component
**Files:**
- Create: `src/components/home/ServicePreviewWindow.tsx`
- Create: `src/components/home/ServicePreviewWindow.test.tsx`

- [ ] **Step 1: Write ServicePreviewWindow test**
  Create `src/components/home/ServicePreviewWindow.test.tsx`:
  ```typescript
  import { render } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import ServicePreviewWindow from './ServicePreviewWindow';

  test('renders preview window with custom coordinates', () => {
    const { container } = render(
      <ServicePreviewWindow activeId="ai-systems" x={100} y={150}>
        <div data-testid="preview-element">Visual Mockup</div>
      </ServicePreviewWindow>
    );
    expect(container.querySelector('.floating-preview-card')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and make sure it fails**
  Run: `npx vitest run src/components/home/ServicePreviewWindow.test.tsx`
  Expected: FAIL
- [ ] **Step 3: Implement ServicePreviewWindow**
  Create `src/components/home/ServicePreviewWindow.tsx`:
  ```typescript
  'use client';
  import React from 'react';
  import { AnimatePresence, motion } from 'framer-motion';

  interface ServicePreviewWindowProps {
    activeId: string | null;
    x: number;
    y: number;
    children: React.ReactNode;
  }

  export default function ServicePreviewWindow({ activeId, x, y, children }: ServicePreviewWindowProps) {
    return (
      <AnimatePresence>
        {activeId && (
          <motion.div
            className="floating-preview-card fixed w-[320px] h-[200px] bg-bg-secondary border border-accent-blue/20 rounded-lg shadow-[0_24px_64px_rgba(0,0,0,0.6),0_0_0_1px_rgba(45,107,255,0.1)] overflow-hidden pointer-events-none z-[100]"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ 
              left: `${x + 24}px`, 
              top: `${y - 100}px` 
            }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
  ```
- [ ] **Step 4: Run test to check it passes**
  Run: `npx vitest run src/components/home/ServicePreviewWindow.test.tsx`
  Expected: PASS
- [ ] **Step 5: Commit**
  Run: `git add src/components/home/ServicePreviewWindow.tsx src/components/home/ServicePreviewWindow.test.tsx && git commit -m "feat: implement cursor-following floating preview card wrapper with Framer Motion entry/exit triggers"`

---

### Task 19: Implement Homepage ServicesSection
**Files:**
- Create: `src/components/home/ServicesSection.tsx`
- Create: `src/components/home/ServicesSection.test.tsx`

- [ ] **Step 1: Write ServicesSection test**
  Create `src/components/home/ServicesSection.test.tsx`:
  ```typescript
  import { render, screen } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import ServicesSection from './ServicesSection';

  test('renders services grotesque titles list', () => {
    render(<ServicesSection />);
    expect(screen.getByText('AI Automation Systems')).toBeInTheDocument();
    expect(screen.getByText('WhatsApp Automation')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and make sure it fails**
  Run: `npx vitest run src/components/home/ServicesSection.test.tsx`
  Expected: FAIL
- [ ] **Step 3: Implement ServicesSection with hover state machine**
  Create `src/components/home/ServicesSection.tsx`:
  ```typescript
  'use client';
  import React, { useState, useEffect } from 'react';
  import SectionLabel from '../ui/SectionLabel';
  import ServicePreviewWindow from './ServicePreviewWindow';
  import { SERVICES_LIST } from '@/constants/services';
  import AIAutomationPreview from '../svg/previews/AIAutomationPreview';
  import CRMPreview from '../svg/previews/CRMPreview';
  import WhatsAppPreview from '../svg/previews/WhatsAppPreview';

  export default function ServicesSection() {
    const [activeId, setActiveId] = useState<string | null>(null);
    const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });
    const [isMobile, setIsMobile] = useState(true);

    useEffect(() => {
      const media = window.matchMedia('(pointer: fine)');
      setIsMobile(!media.matches);
    }, []);

    const handleMouseMove = (e: React.MouseEvent) => {
      if (isMobile) return;
      setMouseCoords({ x: e.clientX, y: e.clientY });
    };

    const renderPreviewContent = (id: string) => {
      switch (id) {
        case 'ai-systems':
          return <AIAutomationPreview />;
        case 'crm':
          return <CRMPreview />;
        case 'whatsapp':
          return <WhatsAppPreview />;
        default:
          return (
            <div className="w-full h-full bg-[#111] flex items-center justify-center font-mono text-[10px] text-text-secondary">
              [SYSTEM SCHEMATIC]
            </div>
          );
      }
    };

    return (
      <section 
        className="relative bg-bg-primary px-6 lg:px-20 py-[120px] select-none"
        onMouseMove={handleMouseMove}
        data-cursor-drag="true"
        data-cursor-text="VIEW"
      >
        <div className="max-w-[1440px] mx-auto relative">
          
          <div className="mb-16">
            <SectionLabel index="[03]" text="WHAT WE BUILD" />
            <h2 className="font-display font-extrabold text-[clamp(40px,6vw,80px)] tracking-tighter leading-[0.95] text-text-primary">
              What we've <span className="font-serif italic text-accent-blue-light">built.</span>
            </h2>
          </div>

          {/* List items */}
          <div className="w-full border-t border-white/5">
            {SERVICES_LIST.map((item) => (
              <div
                key={item.id}
                onMouseEnter={() => !isMobile && setActiveId(item.id)}
                onMouseLeave={() => !isMobile && setActiveId(null)}
                className="group h-[88px] flex items-center justify-between border-b border-white/5 cursor-pointer transition-all duration-300 hover:bg-gradient-to-r hover:from-accent-blue/5 hover:to-transparent px-2"
              >
                <div className="flex items-center gap-6">
                  <span className="font-mono text-xs text-text-muted">{`[${item.index}]`}</span>
                  <span className="font-display text-xl lg:text-3xl font-bold text-text-secondary group-hover:text-text-primary transition-colors duration-200">
                    {item.name}
                  </span>
                </div>

                <div className="flex items-center gap-8 font-mono text-[11px] text-text-muted">
                  <span className="hidden md:inline group-hover:text-text-secondary transition-colors">{`[${item.tags}]`}</span>
                  <span className="group-hover:text-text-secondary transition-colors">{`${item.year} →`}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Cursor Floating Preview */}
        {!isMobile && (
          <ServicePreviewWindow activeId={activeId} x={mouseCoords.x} y={mouseCoords.y}>
            {activeId && renderPreviewContent(activeId)}
          </ServicePreviewWindow>
        )}

      </section>
    );
  }
  ```
- [ ] **Step 4: Run tests to check they pass**
  Run: `npx vitest run src/components/home/ServicesSection.test.tsx`
  Expected: PASS
- [ ] **Step 5: Commit**
  Run: `git add src/components/home/ServicesSection.tsx src/components/home/ServicesSection.test.tsx && git commit -m "feat: implement grotesque services list containing interactive preview triggers and custom view drag events"`

---

### Task 20: Implement Homepage AboutSection
**Files:**
- Create: `src/components/home/AboutSection.tsx`
- Create: `src/components/home/AboutSection.test.tsx`

- [ ] **Step 1: Write AboutSection test**
  Create `src/components/home/AboutSection.test.tsx`:
  ```typescript
  import { render, screen } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import AboutSection from './AboutSection';

  test('renders about content and stat labels', () => {
    render(<AboutSection />);
    expect(screen.getByText('Not just tools.')).toBeInTheDocument();
    expect(screen.getByText('Average lead response time')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and make sure it fails**
  Run: `npx vitest run src/components/home/AboutSection.test.tsx`
  Expected: FAIL
- [ ] **Step 3: Implement AboutSection with GSAP CountUp triggers**
  Create `src/components/home/AboutSection.tsx`:
  ```typescript
  'use client';
  import React, { useEffect, useRef } from 'react';
  import SectionLabel from '../ui/SectionLabel';
  import gsap from 'gsap';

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
  ```
- [ ] **Step 4: Run tests to check they pass**
  Run: `npx vitest run src/components/home/AboutSection.test.tsx`
  Expected: PASS
- [ ] **Step 5: Commit**
  Run: `git add src/components/home/AboutSection.tsx src/components/home/AboutSection.test.tsx && git commit -m "feat: implement AboutSection containing scroll-triggered GSAP CountUp numerical animations"`

---

### Task 21: Implement Homepage ProcessSection
**Files:**
- Create: `src/components/home/ProcessSection.tsx`
- Create: `src/components/home/ProcessSection.test.tsx`

- [ ] **Step 1: Write ProcessSection test**
  Create `src/components/home/ProcessSection.test.tsx`:
  ```typescript
  import { render, screen } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import ProcessSection from './ProcessSection';

  test('renders process steps titles', () => {
    render(<ProcessSection />);
    expect(screen.getByText('Discovery')).toBeInTheDocument();
    expect(screen.getByText('Architecture')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and make sure it fails**
  Run: `npx vitest run src/components/home/ProcessSection.test.tsx`
  Expected: FAIL
- [ ] **Step 3: Implement ProcessSection**
  Create `src/components/home/ProcessSection.tsx`:
  ```typescript
  import React from 'react';
  import SectionLabel from '../ui/SectionLabel';

  export default function ProcessSection() {
    const steps = [
      { num: "01", title: "Discovery", desc: "We map your current workflow and identify every point of friction, delay, and manual effort." },
      { num: "02", title: "Architecture", desc: "We design the automation system — every trigger, condition, action, and integration point." },
      { num: "03", title: "Build & Test", desc: "We build, integrate, and stress-test the system before a single lead touches it." },
      { num: "04", title: "Deploy & Scale", desc: "We deploy, monitor, and continuously optimize as your volume grows." }
    ];

    return (
      <section className="bg-bg-primary px-6 lg:px-20 py-[120px] overflow-hidden">
        <div className="max-w-[1440px] mx-auto">
          
          <div className="mb-16">
            <SectionLabel index="[05]" text="THE PROCESS" />
            <h2 className="font-display font-extrabold text-[clamp(36px,5vw,72px)] tracking-tighter leading-[1.0] text-text-primary">
              How we build.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {steps.map((step, idx) => (
              <div 
                key={step.num}
                className="group relative bg-white/[0.02] border border-white/5 rounded-lg p-10 transition-all duration-300 hover:border-accent-blue/30 hover:bg-accent-blue/[0.04]"
              >
                {/* Connecting arrow path layout */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 text-accent-blue/35 font-mono text-xl z-10 transition-transform group-hover:translate-x-1 duration-300">
                    &rarr;
                  </div>
                )}
                
                <div className="font-display text-5xl font-extrabold text-accent-blue/15 mb-6 select-none">
                  {step.num}
                </div>
                
                <h4 className="font-display text-xl font-bold text-text-primary mb-4">{step.title}</h4>
                <p className="font-body text-text-secondary text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>
    );
  }
  ```
- [ ] **Step 4: Run tests to check they pass**
  Run: `npx vitest run src/components/home/ProcessSection.test.tsx`
  Expected: PASS
- [ ] **Step 5: Commit**
  Run: `git add src/components/home/ProcessSection.tsx src/components/home/ProcessSection.test.tsx && git commit -m "feat: implement ProcessSection cards list with navigation connector highlights"`

---

### Task 22: Implement Homepage ResultsSection
**Files:**
- Create: `src/components/home/ResultsSection.tsx`
- Create: `src/components/home/ResultsSection.test.tsx`

- [ ] **Step 1: Write ResultsSection test**
  Create `src/components/home/ResultsSection.test.tsx`:
  ```typescript
  import { render, screen } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import ResultsSection from './ResultsSection';

  test('renders outcome cards and details', () => {
    render(<ResultsSection />);
    expect(screen.getByText('Systems that perform.')).toBeInTheDocument();
    expect(screen.getByText('Lead response time cut from 4 hours to 47 seconds.')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and make sure it fails**
  Run: `npx vitest run src/components/home/ResultsSection.test.tsx`
  Expected: FAIL
- [ ] **Step 3: Implement ResultsSection**
  Create `src/components/home/ResultsSection.tsx`:
  ```typescript
  import React from 'react';
  import SectionLabel from '../ui/SectionLabel';

  export default function ResultsSection() {
    const cards = [
      { client: "Real Estate Developer — Pune", heading: "Lead response time cut from 4 hours to 47 seconds.", desc: "Automated WhatsApp follow-up, lead qualification, and agent assignment." },
      { client: "Marketing Agency — Delhi", heading: "3x increase in client reporting speed.", desc: "Automated weekly report generation and delivery to 28 clients simultaneously." },
      { client: "Interior Design Studio", heading: "Zero missed leads during off-hours.", desc: "AI assistant handles inquiries, books consultations, sends portfolios." },
      { client: "Real Estate Broker — Mumbai", heading: "Appointment booking fully automated.", desc: "Calendar sync, WhatsApp confirmation, and follow-up — no human touch required." }
    ];

    return (
      <section className="bg-bg-secondary px-6 lg:px-20 py-[120px]">
        <div className="max-w-[1440px] mx-auto">
          
          <div className="mb-16">
            <SectionLabel index="[06]" text="RESULTS" />
            <h2 className="font-display font-extrabold text-[clamp(36px,5vw,72px)] tracking-tighter leading-[1.0] text-text-primary">
              Systems that perform.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {cards.map((card, idx) => (
              <div 
                key={idx}
                className="bg-bg-primary border border-white/5 rounded-lg p-10 hover:border-white/10 transition-colors relative pl-12"
              >
                {/* Left accent border gradient bar */}
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-accent-blue to-accent-blue/30 rounded-l-lg" />
                
                <span className="font-mono text-[10px] text-text-muted tracking-widest uppercase mb-4 block">{card.client}</span>
                <h4 className="font-display text-xl lg:text-2xl font-bold text-text-primary mb-4 leading-snug">{card.heading}</h4>
                <p className="font-body text-text-secondary text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>
    );
  }
  ```
- [ ] **Step 4: Run tests to check they pass**
  Run: `npx vitest run src/components/home/ResultsSection.test.tsx`
  Expected: PASS
- [ ] **Step 5: Commit**
  Run: `git add src/components/home/ResultsSection.tsx src/components/home/ResultsSection.test.tsx && git commit -m "feat: implement ResultsSection performance outcome cards"`

---

### Task 23: Implement Homepage CTASection
**Files:**
- Create: `src/components/home/CTASection.tsx`
- Create: `src/components/home/CTASection.test.tsx`

- [ ] **Step 1: Write CTASection test**
  Create `src/components/home/CTASection.test.tsx`:
  ```typescript
  import { render, screen } from '@testing-library/react';
  import { expect, test } from 'vitest';
  import CTASection from './CTASection';

  test('renders CTA headlines and buttons', () => {
    render(<CTASection />);
    expect(screen.getByText('READY TO AUTOMATE?')).toBeInTheDocument();
    expect(screen.getByText('Stop managing.')).toBeInTheDocument();
  });
  ```
- [ ] **Step 2: Run test and make sure it fails**
  Run: `npx vitest run src/components/home/CTASection.test.tsx`
  Expected: FAIL
- [ ] **Step 3: Implement CTASection with pulsing glow**
  Create `src/components/home/CTASection.tsx`:
  ```typescript
  'use client';
  import React from 'react';
  import Link from 'next/link';
  import MagneticButton from '../ui/MagneticButton';
  import { motion } from 'framer-motion';

  export default function CTASection() {
    return (
      <section className="bg-bg-primary px-6 lg:px-20 py-40 text-center relative overflow-hidden flex flex-col items-center">
        
        {/* Glow backdrop blob */}
        <motion.div 
          className="absolute w-[600px] h-[400px] bg-accent-blue/10 rounded-full blur-[100px] pointer-events-none z-0"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
        />

        <div className="max-w-[1440px] mx-auto w-full relative z-10 flex flex-col items-center">
          
          <span className="font-mono text-xs text-text-muted tracking-[0.15em] uppercase mb-8">READY TO AUTOMATE?</span>
          
          <h2 className="font-display font-extrabold text-[clamp(44px,7vw,96px)] tracking-tighter leading-[0.9] text-text-primary mb-8">
            Stop managing.<br/>Start scaling.
          </h2>

          <p className="font-body text-text-secondary text-lg md:text-xl leading-relaxed mb-12 max-w-[500px]">
            Your systems should run your business. Let's build them.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-block bg-gradient-to-r from-accent-blue to-accent-blue/80 hover:scale-[1.02] text-white font-body text-sm font-semibold tracking-wider uppercase px-8 py-4 rounded border border-accent-blue/30 shadow-[0_4px_20px_rgba(45,107,255,0.4)] transition-all duration-300"
              >
                Book a Free Call &rarr;
              </Link>
            </MagneticButton>

            <Link
              href="/work"
              className="inline-block bg-transparent text-text-secondary hover:text-text-primary font-body text-sm font-medium tracking-wider uppercase px-8 py-4 rounded border border-white/10 hover:border-white/30 transition-all duration-300"
            >
              View Our Work
            </Link>
          </div>

        </div>

      </section>
    );
  }
  ```
- [ ] **Step 4: Run tests to check they pass**
  Run: `npx vitest run src/components/home/CTASection.test.tsx`
  Expected: PASS
- [ ] **Step 5: Commit**
  Run: `git add src/components/home/CTASection.tsx src/components/home/CTASection.test.tsx && git commit -m "feat: implement pulsing halo backdrop CTASection with primary magnetic buttons"`

---

### Task 24: Assemble Homepage and Route
**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Write homepage routing component**
  Modify `src/app/page.tsx`:
  ```typescript
  import Hero from "@/components/home/Hero";
  import MarqueeBar from "@/components/home/MarqueeBar";
  import ServicesSection from "@/components/home/ServicesSection";
  import AboutSection from "@/components/home/AboutSection";
  import ProcessSection from "@/components/home/ProcessSection";
  import ResultsSection from "@/components/home/ResultsSection";
  import CTASection from "@/components/home/CTASection";

  export default function Home() {
    return (
      <div className="flex flex-col">
        <Hero />
        <MarqueeBar />
        <ServicesSection />
        <AboutSection />
        <ProcessSection />
        <ResultsSection />
        <CTASection />
      </div>
    );
  }
  ```
- [ ] **Step 2: Commit**
  Run: `git add src/app/page.tsx && git commit -m "feat: assemble complete homepage sections pipeline"`

---

### Task 25: Implement Services Detail Page
**Files:**
- Create: `src/app/services/page.tsx`

- [ ] **Step 1: Implement Services page grid**
  Create `src/app/services/page.tsx`:
  ```typescript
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
  ```
- [ ] **Step 2: Commit**
  Run: `git add src/app/services/page.tsx && git commit -m "feat: implement /services specification grid details page"`

---

### Task 26: Implement Work Case Studies Page
**Files:**
- Create: `src/app/work/page.tsx`
- Create: `src/app/work/[slug]/page.tsx`

- [ ] **Step 1: Implement selected work index**
  Create `src/app/work/page.tsx`:
  ```typescript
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
  ```
- [ ] **Step 2: Implement slug detail route template**
  Create `src/app/work/[slug]/page.tsx`:
  ```typescript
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
  ```
- [ ] **Step 3: Commit**
  Run: `git add src/app/work/page.tsx src/app/work/[slug]/page.tsx && git commit -m "feat: implement selected /work list and dynamic case study slug detail routes"`

---

### Task 27: Implement About Page
**Files:**
- Create: `src/app/about/page.tsx`

- [ ] **Step 1: Implement static about details**
  Create `src/app/about/page.tsx`:
  ```typescript
  import React from 'react';
  import SectionLabel from '@/components/ui/SectionLabel';
  import CTASection from '@/components/home/CTASection';

  export default function AboutPage() {
    return (
      <div className="bg-bg-primary min-h-screen">
        
        {/* Hero */}
        <section className="px-6 lg:px-20 py-24 border-b border-white/5">
          <div className="max-w-[1440px] mx-auto">
            <SectionLabel index="[04]" text="OUR PHILOSOPHY" />
            <h1 className="font-display font-extrabold text-[clamp(44px,7vw,96px)] tracking-tighter leading-[0.95] text-text-primary mb-6">
              Built on intent.
            </h1>
            <p className="font-body text-text-secondary text-lg max-w-[500px]">
              Why Atineor exists and how we think about workflow engineering.
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="px-6 lg:px-20 py-20 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 font-body">
            <div>
              <h3 className="font-display text-2xl font-bold text-text-primary mb-6">Our Mission</h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-6">
                We believe that human potential is wasted on repetitive operational administrative friction. We engineer robust, autonomous layers that handle these chores reliably.
              </p>
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-text-primary mb-6">Our Values</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-bg-secondary border border-white/5 rounded p-6">
                  <div className="font-mono text-accent-blue-light mb-2">01</div>
                  <h5 className="font-bold text-xs uppercase mb-2">Intention</h5>
                  <p className="text-[11px] text-text-secondary">Deliberate spacing, architecture, and code design.</p>
                </div>
                <div className="bg-bg-secondary border border-white/5 rounded p-6">
                  <div className="font-mono text-accent-blue-light mb-2">02</div>
                  <h5 className="font-bold text-xs uppercase mb-2">Outcome</h5>
                  <p className="text-[11px] text-text-secondary">We focus purely on measurable client time savings.</p>
                </div>
                <div className="bg-bg-secondary border border-white/5 rounded p-6">
                  <div className="font-mono text-accent-blue-light mb-2">03</div>
                  <h5 className="font-bold text-xs uppercase mb-2">Precision</h5>
                  <p className="text-[11px] text-text-secondary">Highly optimized loops with TDD verification.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </div>
    );
  }
  ```
- [ ] **Step 2: Commit**
  Run: `git add src/app/about/page.tsx && git commit -m "feat: implement /about mission and values grid panels"`

---

### Task 28: Implement Inverse Theme Contact Page
**Files:**
- Create: `src/app/contact/page.tsx`
- Create: `src/components/canvas/ContactPanels.tsx`

- [ ] **Step 1: Create Contact Page static blue-gradient shader canvas panel**
  Create `src/components/canvas/ContactPanels.tsx`:
  ```typescript
  'use client';
  import React from 'react';

  export default function ContactPanels({ width, height }: { width: string; height: string }) {
    return (
      <div 
        className="relative border border-accent-blue/20 bg-[#0A0A0A] overflow-hidden"
        style={{ width, height }}
      >
        {/* Ambient static gradient simulation */}
        <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue/30 via-bg-primary to-accent-blue/5 animate-pulse" />
        <div className="absolute top-2 left-2 text-neutral-600 font-mono text-xs font-semibold select-none">+</div>
        <div className="absolute top-2 right-2 text-neutral-600 font-mono text-xs font-semibold select-none">+</div>
        <div className="absolute bottom-2 left-2 text-neutral-600 font-mono text-xs font-semibold select-none">+</div>
        <div className="absolute bottom-2 right-2 text-neutral-600 font-mono text-xs font-semibold select-none">+</div>
      </div>
    );
  }
  ```
- [ ] **Step 2: Implement Light Room Contact Form page**
  Create `src/app/contact/page.tsx`:
  ```typescript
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
  ```
- [ ] **Step 3: Commit**
  Run: `git add src/app/contact/page.tsx src/components/canvas/ContactPanels.tsx && git commit -m "feat: implement inverse-themed /contact form with mock submission success states"`

---

## Verification Plan

### Automated Tests
- To run Vitest component suites: `npx vitest run`

### Manual Verification
- Execute local production builds to guarantee no React server rendering hydration conflicts: `pnpm run build`
- Open dev server `pnpm run dev` and navigate manually through all routes (`/`, `/services`, `/work`, `/about`, `/contact`) to verify responsiveness, page animations, and color changes.
