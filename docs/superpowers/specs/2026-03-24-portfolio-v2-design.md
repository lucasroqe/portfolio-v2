# Portfolio V2 — Design Spec
**Date:** 2026-03-24
**Author:** Lucas Roque
**Status:** Approved (rev 2)

---

## Context

The current portfolio (`/`) is based directly on the chanhdai.com template. While personal data has been updated (PT-BR content, Education section, Dock navigation), the visual DNA remains nearly identical: same zinc palette, same retro grid aesthetic with full-viewport screen-line borders, same section layout. The goal of V2 is to create a distinct visual identity — **"Clean & Glow"** — that is unmistakably Lucas's own, drawing inspiration from Linear.app (clean, dark, subtle accents) and paco.me (typographic confidence, minimal decoration), while staying minimalist and keeping all structural content.

**Constraints:**
- Original `/` route must not be modified
- Section structure is preserved: Profile → About → Stack → Projects → Experiences → Education
- One-column centered layout, dark theme
- No loud colors or heavy visual effects — personality through subtle detail

---

## Approach: "Clean & Glow"

### 1. Color & Typography System

**Colors:**
- Base: `zinc-950` background (dark) / `white` background (light)
- Text: `zinc-50` primary / `zinc-950` (light mode)
- **New accent:** `indigo-500` (dark) / `indigo-600` (light) — used only for glow effects, tag borders, gradient underlines, and avatar ring. Never as a fill color on large areas.
- Borders/separators: `linear-gradient(to right, transparent, oklch(var(--color-zinc-700)) 50%, transparent)` — 1px height, fades at edges. In light mode: `zinc-200` center color.
- Remove all `screen-line` utility classes.

**Light mode for accent elements:**
- Radial glow behind avatar: `indigo-100` at 60% opacity (light mode) / `indigo-500` at 15% (dark)
- Avatar ring gradient: `indigo-400 → violet-400` (both modes, slightly lighter in light)
- Project card hover shadow: `indigo-500/15` (dark) / `indigo-400/20` (light)
- Tag borders: `indigo-500/30` (dark) / `indigo-500/40` (light)

**Typography:**
- Section titles: `text-4xl font-bold` (up from `text-3xl`)
- Bio subtitle ("Desenvolvedor de Software."): `Geist Sans` regular — removes `Geist Pixel Square`
- Technical labels / dates: `Geist Mono text-xs opacity-60`
- Body: `leading-relaxed`

### 2. Route & Layout Structure

**Route group:**
- V2 lives in its own route group `(v2)` to avoid inheriting the `(app)` layout (which carries `screen-line` borders and the current header/footer)
- Path: `src/app/(v2)/v2/page.tsx` with `src/app/(v2)/layout.tsx`

**V2 layout (`src/app/(v2)/layout.tsx`):**
- Minimal wrapper — does NOT re-declare `<html>`/`<body>`, fonts, dark mode script, or `Providers` (root `src/app/layout.tsx` handles all of that for every route, including `/v2`)
- Does NOT include `<DuckFollower />` — root layout already renders it
- No sticky header, no screen-line borders, no SiteFooter with screen-lines
- Renders: `<main>` wrapping `{children}` + `<Navbar />` (Dock)

**Spacing:**
- Section padding: `py-14` (up from ~`py-8`)
- Max-width: `max-w-3xl mx-auto px-4`

**Section IDs:**
- Each section must preserve its `id` attribute for Dock anchor links:
  - `id="about"` on About section
  - `id="stack"` on Tech Stack section
  - `id="projects"` on Projects section
  - `id="experiences"` on Experiences section
  - `id="education"` on Education section

### 3. SectionPanel — V2 Section Wrapper

All V2 sections use a new `SectionPanel` component instead of the existing `Panel` (which hardcodes `screen-line-before screen-line-after border-x border-edge`).

```tsx
// src/features/portfolio/components/v2/section-panel.tsx
// Props: id?, className?, children
// Renders: <section> with py-14, no lateral borders, no screen-lines
```

**SectionDivider:**
```tsx
// src/features/portfolio/components/v2/section-divider.tsx
// Renders: <div aria-hidden> with h-px, bg-gradient-to-r from-transparent via-zinc-700 to-transparent
// Light mode: via-zinc-200
```

### 4. SectionWrapper — Scroll Animation

All sections are wrapped with a `SectionWrapper` that provides scroll-triggered entrance:

```tsx
// src/features/portfolio/components/v2/section-wrapper.tsx
// Framer Motion: initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
// transition={{ duration: 0.4, ease: 'easeOut' }}
// viewport={{ once: true, margin: '-40px' }}
```

Child lists use `staggerChildren: 0.05` via `variants` on the parent `motion.div`.

### 5. Profile Header

File: `src/features/portfolio/components/v2/profile-header.tsx`

- **Radial glow behind avatar:** positioned `absolute`, `w-48 h-48`, `bg-[radial-gradient(circle,oklch(0.55_0.2_270/0.15),transparent_70%)]` (dark). Light mode: `bg-[radial-gradient(circle,oklch(0.7_0.15_270/0.6),transparent_70%)]`
- Avatar ring: `ring-2 ring-offset-2` with gradient via pseudo-element or wrapper `div` with `bg-gradient-to-br from-indigo-500 to-violet-500` and `p-[2px] rounded-full`
- Name "Lucas": unchanged
- Bio subtitle: `Geist Sans text-sm text-zinc-400`
- Social links: render below name/bio using existing `social-links.ts` data (GitHub link) — same row as bio, `flex gap-3 mt-2`

### 6. Project Cards

File: `src/features/portfolio/components/v2/projects/project-card.tsx`

- Hover box-shadow: applied via inline `style` prop (not Tailwind arbitrary) to avoid v4 syntax issues:
  ```ts
  style={{ boxShadow: hovering ? '0 0 0 1px oklch(0.55 0.2 270 / 0.2), 0 8px 24px oklch(0.55 0.2 270 / 0.1)' : 'none' }}
  ```
  Use `useState(false)` + `onMouseEnter/onMouseLeave`
- `scale(1.01)` via Framer Motion `whileHover={{ scale: 1.01 }}`, `transition={{ duration: 0.2 }}`
- Image overlay: `<div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-zinc-950 to-transparent" />` (dark). Light mode: `from-white`
- Skill tags: `border border-indigo-500/30` (dark) / `border-indigo-500/40` (light)

### 7. Tech Stack Icons

File: `src/features/portfolio/components/v2/tech-stack.tsx`

The `tech-stack-icons` library does **not** expose brand color data. The hover effect is:
- On hover: swap `variant` prop from `'auto'` to `'light'` (shows the colored/branded SVG variant instead of monochrome)
- Add `drop-shadow` filter via CSS: `hover:drop-shadow-[0_0_6px_rgba(99,102,241,0.5)]` (indigo glow as a uniform accent, not per-brand)
- This requires `useState` per icon or a single hover state on the grid with CSS `:hover` sibling targeting

### 8. Experiences & Education

Files: `src/features/portfolio/components/v2/experiences/` and `v2/education/`

- Replace `Panel` with `SectionPanel`
- Replace section dividers with `SectionDivider`
- Wrap each section in `SectionWrapper`
- Internal experience/education item components can be reused from the existing ones (copy + adjust import for new Panel)
- Preserve `isExpanded` collapsible behavior

---

## File Structure

```
src/
  app/
    (v2)/
      layout.tsx                        ← minimal layout (no screen-lines, no app header)
      v2/
        page.tsx                        ← new route: /v2
  features/
    portfolio/
      components/
        v2/
          section-panel.tsx             ← section wrapper without screen-lines
          section-divider.tsx           ← fading gradient 1px line
          section-wrapper.tsx           ← Framer Motion scroll entrance
          profile-header.tsx            ← glow avatar, gradient ring, sans bio
          about.tsx                     ← SectionPanel + SectionWrapper
          tech-stack.tsx                ← variant swap + indigo glow on hover
          projects/
            index.tsx                   ← stagger, SectionWrapper
            project-card.tsx            ← hover glow (style prop), image overlay
          experiences/
            index.tsx                   ← SectionWrapper, SectionDivider
            experience-item.tsx         ← reuse from v1, adjust Panel import
          education/
            index.tsx                   ← SectionWrapper, SectionDivider
```

**Reused without change:**
- `src/features/portfolio/data/` (all data files)
- `src/components/ui/` (all UI primitives)
- `src/components/duck-follower-core.tsx`
- `src/components/navbar.tsx` (Dock — links to `/` for Home, `#about` for anchor)

---

## What Changes vs chanhdai.com

| Element | chanhdai.com / Current | V2 |
|---|---|---|
| Viewport borders | Screen-line extending full width | Removed |
| Section dividers | Radial dot grid | Fading 1px gradient line |
| Accent color | None (zinc only) | Indigo (glow only) |
| Section titles | `text-3xl` | `text-4xl` |
| Bio font | Geist Pixel Square | Geist Sans |
| Avatar ring | Solid zinc | Indigo→Violet gradient |
| Profile bg | Flat | Radial indigo glow |
| Project card hover | Basic | Glow shadow (style prop) + scale |
| Stack icon hover | Zinc monochrome | Colored variant + indigo glow |
| Section entrance | Instant | Fade + slide-up (Framer) |
| Vertical spacing | Tight | Generous (py-14) |
| Route group | `(app)` | `(v2)` — own layout |

---

## Verification

1. Run `pnpm dev` and navigate to `/v2`
2. Confirm original `/` renders exactly as before — no changes
3. Confirm `/v2` has no `screen-line` borders in header or between sections
4. Verify all 6 sections render with correct data from shared data files
5. Toggle dark/light mode: accent glow colors must be visible and appropriate in both modes
6. Hover a project card: glow shadow and scale should appear, image overlay visible
7. Hover a tech stack icon: should switch to colored variant + indigo drop-shadow
8. Scroll down: each section should fade-in + slide-up as it enters viewport
9. Click `#about` in Dock: should scroll to About section (ID must exist)
10. Test on mobile (320px): one-column layout, no overflow, Dock visible
