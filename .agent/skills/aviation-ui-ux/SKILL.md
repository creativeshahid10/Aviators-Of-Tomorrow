---
name: aviation-ui-ux
description: Production-grade design system guidelines for Aviators Of Tomorrow. Covers Glassmorphism, Modern Gradients, Flat UI, Aviation Color Theory, Tailwind CSS, Aceternity UI, and Framer Motion micro-interactions.
---

# Aviation UI/UX Design System Skill (Aviators Of Tomorrow)

## 1. Aviation Color Palette & Tokens
Use these strict HSL / Hex design tokens across the website:

- **Cockpit Navy (Primary Brand / Background Dark)**: `#0A192F` (`hsl(218, 65%, 11%)`)
- **Aero Deep Blue (Secondary Background)**: `#0F172A` (`hsl(222, 47%, 11%)`)
- **Aviation Gold / Epaulette Stripe (Accent / CTA)**: `#F59E0B` (`hsl(38, 92%, 50%)`)
- **Sky Cyan (Highlight / Trust Signals)**: `#0EA5E9` (`hsl(199, 89%, 48%)`)
- **Altimeter Emerald (Success / Passes)**: `#10B981` (`hsl(158, 64%, 52%)`)
- **Warning Amber (Notice / Deadlines)**: `#F97316` (`hsl(25, 95%, 53%)`)
- **Cloud Slate (Light Background / Text Muted)**: `#F8FAFC` / `#94A3B8`
- **Pure White**: `#FFFFFF`

---

## 2. Glassmorphism & Transparent UI Patterns

### Glass Card (Tailwind Standard)
```html
<div class="backdrop-blur-xl bg-slate-900/60 border border-slate-700/50 shadow-2xl rounded-2xl p-6 text-white transition-all duration-300 hover:border-cyan-500/50 hover:shadow-cyan-500/10 hover:-translate-y-1">
  <!-- Card content -->
</div>
```

### Glass Navbar (Sticky)
```html
<header class="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-950/70 border-b border-slate-800/80 transition-all duration-200">
  <!-- Nav items -->
</header>
```

---

## 3. High-Converting Gradients

### 1. Hero Cockpit Gradient
```css
background: radial-gradient(circle at 50% 0%, rgba(14, 165, 233, 0.15) 0%, rgba(10, 25, 47, 1) 70%);
```

### 2. High-Intent Golden CTA Button
```html
<button class="relative group overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 px-7 py-3.5 font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-amber-500/40 active:scale-[0.98]">
  <span class="relative z-10 flex items-center gap-2">Book Free Demo Class ✈️</span>
  <div class="absolute inset-0 -translate-x-full group-hover:translate-x-full duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform ease-out"></div>
</button>
```

### 3. Mesh Glow Accent (Aceternity Style)
```html
<div class="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-cyan-500/20 to-blue-600/30 blur-3xl pointer-events-none rounded-full"></div>
```

---

## 4. Flat UI Input Fields (Clean Form UX)
```html
<input 
  type="text" 
  class="w-full rounded-xl bg-slate-900/80 border border-slate-700 px-4 py-3.5 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-200"
  placeholder="Enter your WhatsApp number..."
/>
```

---

## 5. UI Quality Guardrails
- **NEVER** use low-contrast text (e.g. gray text on dark gray background). Must pass WCAG AAA (contrast ratio >= 7:1 for normal text).
- **NEVER** build layout without mobile touch targets of at least `48x48 px`.
- **ALWAYS** include subtle hover elevation (`hover:-translate-y-1` + border illumination) on cards.
- **ALWAYS** use Framer Motion with `reduceMotion` accessibility checks.
