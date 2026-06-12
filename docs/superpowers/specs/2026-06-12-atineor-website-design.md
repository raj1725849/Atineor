# Atineor Website Design Specification
**Date**: 2026-06-12  
**Status**: Draft (Pending User Review)

---

## 1. Project Identity
- **Company Name**: Atineor
- **Tagline**: Intelligent Business Systems
- **Core Value Proposition**: Eliminating manual business operations (lead management, CRM, WhatsApp booking, and workflow automation) through premium bespoke systems.
- **Desired Perception**: Institutional, premium, authoritative. Avoid Webflow template/freelancer portfolio vibes.

---

## 2. Technology Stack & Packages
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Package Manager**: `pnpm`
- **Animation Layer 1**: GSAP 3 + ScrollTrigger (for scroll scrub, drawing connecting SVG paths, text splitting)
- **Animation Layer 2**: Framer Motion (for page transition container, hover micro-interactions, spring animations)
- **3D Layer**: Three.js + `@react-three/fiber` + `@react-three/drei` (for ambient drifting light shader background)
- **Icons**: `lucide-react` (minimal use)

---

## 3. Design System & Tokens

### 3.1 Color Palette
- `--color-bg-primary`: `#0A0A0A` (Dominant dark canvas)
- `--color-bg-secondary`: `#111111` (Cards, panels, elevated surfaces)
- `--color-bg-tertiary`: `#161616` (Section alternates, footer)
- `--color-text-primary`: `#F0F0F0` (Headlines, primary copy)
- `--color-text-secondary`: `#888888` (Subheadlines, descriptions, labels)
- `--color-text-muted`: `#444444` (Dividers, index tags)
- `--color-accent-blue`: `#2D6BFF` (Atlanta Club blue)
- `--color-accent-blue-light`: `#5B8EFF` (Hover accents, Playfair italics)
- `--color-accent-blue-glow`: `rgba(45, 107, 255, 0.15)`
- `--color-border`: `rgba(255, 255, 255, 0.06)` (Subtle borders)
- `--color-border-active`: `rgba(45, 107, 255, 0.4)` (Focused inputs/borders)

### 3.2 Typography Pairing
- **Display Font**: `Syne` (weights 700, 800) — Used for large display headlines. Tracked tightly: `-0.03em` to `-0.05em`.
- **Body Font**: `Inter` (weights 300, 400, 500) — Used for all body text, navigation links, and descriptions. Max-width: `65ch` for readability.
- **Accent Serif**: `Playfair Display` (weights 400 italic, 700 italic) — Maximum **one italic word** per section header. Styled in `--color-accent-blue-light`.
- **Mono Font**: `JetBrains Mono` (weight 400) — Used for index labels (e.g., `[01]`), tags, contact details, and technical metadata.

---

## 4. Components & Interactions

### 4.1 Custom Cursor
- Active on desktop devices (`pointer` media query matches).
- **Default State**: 10px circular dot, white, with `mix-blend-mode: difference` following the mouse coordinates with a smooth 80ms lerp delay.
- **Hover State**: Scales to 40px circle, solid `rgba(45, 107, 255, 0.8)`, `mix-blend-mode: normal`.
- **Drag State** (on Services List): Scales to 80px circle, text `"VIEW"` centered inside in `JetBrains Mono` 10px, white.

### 4.2 Scroll Progress
- A 1px vertical timeline progress bar fixed on the left-middle side of the screen.
- Fills dynamically with `--color-accent-blue` at 50% opacity based on scroll percentage.

### 4.3 Navigation & Liquid Page Transitions
- **Navbar**: Fixed 72px tall bar. Blurs dynamically with `backdrop-filter: blur(24px)` and borders show on scroll.
- **Transitions**: Uses Framer Motion `AnimatePresence` and a liquid wave-morphing SVG path wipe:
  - Default: `#0A0A0A` (Dark wave) sweeps bottom-to-top on page exit, and top-to-bottom on page enter.
  - Contact Exit: When leaving the light `/contact` page, the sweep color matches `#F0F0F0` (Light wave) to sweep the light room away and transition back to the dark room.

### 4.4 Services Hover Preview
- A grotesque list where each item row has height `88px` on desktop.
- Hovering an item displays a `320px x 200px` floating preview window featuring custom looping animated vector graphics representing the specific system:
  - **AI Automation**: Node graphs with pulsing nodes and connections.
  - **CRM Automation**: Flowcharts with data streams.
  - **WhatsApp Automation**: Alternating speech bubbles simulating auto-response.
  - **Lead Management**: Vertical funnel visualization.

### 4.5 Drifting Shader Canvas (Three.js)
- A fullscreen background `<canvas>` running a custom GLSL fragment shader simulating deep navy `#0A1A3F`, electric blue `#2D6BFF`, and near-black `#050510` fluid pools.
- Rendered on-demand (`frameloop="demand"`) and throttled to 30fps to maintain mobile CPU efficiency.

---

## 5. Page Implementations

1. **Homepage (`/`)**:
   - Section 1: Hero with drifting GLSL background, staggered Syne headline lines, descriptor paragraph, scroll indicator.
   - Section 2: Marquee scrolling text strip.
   - Section 3: Services (Selected Work) interactive list.
   - Section 4: About/Positioning with GSAP CountUp stats (60s response time, 98% reduction in manual tasks).
   - Section 5: Process (4 cards, connecting animated SVG arrows).
   - Section 6: Results/Social proof (4 detailed outcome cards).
   - Section 7: CTA (Pulse glow overlay behind CTA buttons).
   - Section 8: Footer (4-column grid layout).
2. **Services Page (`/services`)**:
   - Detail grids of each automation system. Outcomes list, dynamic layout.
3. **Work Page (`/work`)**:
   - Portfolio grid referencing cases studies with Slug sub-pages.
4. **About Page (`/about`)**:
   - Mission, Values (3-card grid).
5. **Contact Page (`/contact`)**:
   - Inverse theme: `#F0F0F0` light canvas, `#0A0A0A` typography.
   - Dual-abstract canvas panels representing fluid blue gradients.
   - Corner marker symbols (`+`) and Playfair Display italic text accents.
   - Frontend form with Name, Company, Email, Message, and inline success feedback state.

---

## 6. Verification & Performance
- **Responsiveness**: Complete single-column fallback on screens `< 768px`. Disable custom cursors and mouse-follow preview window (replaces with tap-expanded layout).
- **LCP Optimization**: Code split Three.js canvas dynamically via `next/dynamic` and defer mounting until hydrations finish.
- **Accessibility**: Respect `prefers-reduced-motion` to disable transitions and GLSL rendering.
