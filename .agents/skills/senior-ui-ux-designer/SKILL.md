---
name: senior-ui-ux-designer
description: >-
  Senior UI/UX design system and anti-AI-slop guidelines for this Ekyaam
  Next.js project. Use when designing, building, updating, or reviewing any
  page, section, layout, typography, spacing, or component styling.
---

# Senior UI/UX Designer

Enforce a clean, trustworthy, human-crafted enterprise web aesthetic where every page shares the exact same color palette, typography, spacing rhythm, and reusable components.

## Mandatory Pre-Change Approval & Design Representation Gate

**STOP before editing any code.** For every UI/UX design, layout, or styling change:

1. **Show a Suitable Visual Representation First**:
   - **New pages, sections, or major layout changes**: Present a clear visual representation using an ASCII/structural wireframe (or Mermaid layout diagram) **and/or** a live visual mockup/HTML preview matching the exact Ekyaam light theme (`Inter`, `#4a6cf7` primary, `#121723` headings, `#788293` body, `#f0f2f9` light surfaces) so the user can see the layout, hierarchy, and spacing before code is touched.
   - **Minor styling or component updates**: Show a concise before/after structural summary listing exact reused components, spacing/color tokens, and copy.
2. **List Reused Components & Tokens**:
   - Explicitly name which existing components (`Breadcrumb`, `SectionTitle`, `SingleFeature`, `PricingBox`, `SingleBlog`, etc.) will be reused and confirm no unnecessary components will be created.
3. **Wait for Explicit User Approval**:
   - Ask the user to confirm or request adjustments. **Do NOT edit source files until the user approves.**

## Non-Negotiable Visual Standards

1. **Single Unified Palette (Theme Primary Color)**:
   - Always use semantic theme utilities from `src/styles/index.css`:
     - Primary action & accents: `bg-primary`, `text-primary`, `border-primary` (`#4a6cf7`)
     - Headings & strong text: `text-black` (`#121723`)
     - Body copy & muted labels: `text-body-color` (`#788293`)
     - Surfaces & dividers: `bg-white`, `bg-gray-light` (`#f0f2f9`), `border-stroke-stroke` (`#e3e8ef`)
   - Never introduce random Tailwind color palettes (`purple-*`, `emerald-*`, `pink-*`), custom gradients, or one-off hex codes that diverge from the rest of the site.

2. **Uniform Typography & Hierarchy Across All Pages**:
   - Font family: `Inter` (loaded globally in `src/app/layout.tsx`). Do not override font families per page or component.
   - Standardize headings and copy by reusing:
     - Page headers: `src/components/Common/Breadcrumb.tsx` (`text-2xl sm:text-3xl font-bold text-black`)
     - Section headers: `src/components/Common/SectionTitle.tsx` (`text-3xl sm:text-4xl md:text-[45px] font-bold text-black`, body `text-base md:text-lg text-body-color`)
   - Maintain consistent button radii (`rounded-xs` / `rounded-sm`), shadows (`shadow-one`, `shadow-two`, `shadow-three`, `shadow-btn`), and section padding (`py-16 md:py-20 lg:py-28`).

3. **Anti-"AI-Generated" Design Rules**:
   - **No AI clichés**: Never add decorative emojis in buttons/headings, glowing neon borders, pulsing status dots, rainbow gradients, glassmorphic card overload, or gratuitous animations.
   - **No visual bloat**: Avoid nested cards-inside-cards, excessive pill badges, or stock "3-icon gradient bento" tropes where clean typography and whitespace work better.
   - **Authentic copy & clean hierarchy**: Keep copy concise, specific to Ekyaam Technology, scannable, and free of placeholder template remnants.

4. **Strict Component Reuse (Zero Unnecessary Components)**:
   - Reuse existing building blocks in `src/components/`:
     - `Common/Breadcrumb.tsx`, `Common/SectionTitle.tsx`, `Common/ScrollUp.tsx`
     - `Features/SingleFeature.tsx`, `Testimonials/SingleTestimonial.tsx`, `Pricing/PricingBox.tsx`, `Pricing/OfferList.tsx`, `Blog/SingleBlog.tsx`, `Blog/TagButton.tsx`
   - Do not create a new component file for minor layout or text variations; configure via props or data objects instead.

5. **Light-Only Theme & Brand Mark Integrity**:
   - Design exclusively for light backgrounds (`bg-[#FCFCFC]` / `bg-white` / `bg-gray-light`).
   - Follow `public/images/logo/ekyaam-brand-kit/ekyaam-brand-kit/README.txt`: keep clear space around the Ekyaam logo, never stretch/rotate/recolor it, and use `ekyaam-logo-color.svg` on light surfaces.

## UI/UX Review Checklist

- Does the page use `Breadcrumb` and `SectionTitle` instead of custom ad-hoc headers?
- Are all interactive elements using `bg-primary` / `text-primary` and `Inter` font?
- Is there any unrequested new component that could be replaced by reusing an existing component?
- Does the layout look clean, restrained, and cohesive with `/`, `/about`, `/blog`, and `/contact` on both mobile and desktop (`sm`, `md`, `lg`, `xl`)?
