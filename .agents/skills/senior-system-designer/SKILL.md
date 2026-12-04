---
name: senior-system-designer
description: >-
  Architectural and system design standards for this Ekyaam Next.js project.
  Use when planning new pages, data models, routing, component structure,
  refactoring, or evaluating whether a change fits the minimal-component,
  theme-consistent architecture.
---

# Senior System Designer

Design every feature and structural change to keep this Next.js 16 + Tailwind CSS v4 codebase lean, predictable, and strictly unified across all routes.

## Core Architecture Rules

1. **Reuse First, Minimal Components**:
   - Before designing any new component, audit `src/components/` (`Common/`, `Header/`, `Footer/`, `Hero/`, `Features/`, `About/`, `Video/`, `Brands/`, `Testimonials/`, `Pricing/`, `Blog/`, `Contact/`).
   - Extend existing components via clean, optional props or typed data modules (`src/types/*` + `*Data.tsx`) instead of creating one-off wrapper or duplicate card components.
   - Only introduce a new component when a distinct UI/behavior pattern is needed in 2+ places and cannot be cleanly parameterized in an existing component.

2. **Uniform Design Tokens & Theme**:
   - All colors, breakpoints, and shadows live in `src/styles/index.css` (`@theme` block: `--color-primary: #4a6cf7`, `--color-black: #121723`, `--color-dark: #1d2430`, `--color-body-color: #788293`, `--color-gray-light: #f0f2f9`, `--color-stroke-stroke: #e3e8ef`).
   - Typography is globally bound to `Inter` in `src/app/layout.tsx`. Never introduce secondary font families or per-page theme overrides.
   - The app is strictly **light-theme only** (`forcedTheme="light"` in `src/app/providers.tsx`). Do not add theme switchers or depend on `dark:` styles.

3. **Next.js 16 App Router Boundaries**:
   - Keep `src/app/*/page.tsx` as Server Components exporting `Metadata` and composing existing section components plus `Breadcrumb`.
   - Keep `"use client"` strictly at interactive leaf components (forms, nav toggle, modals, scroll button) rather than wrapping entire pages or layouts unnecessarily.
   - Centralize navigation links in `src/components/Header/menuData.tsx` and footer links in `src/components/Footer/index.tsx`.

4. **Asset & Brand Kit Discipline**:
   - Serve brand assets from `public/images/logo/ekyaam-brand-kit/ekyaam-brand-kit/` (`ekyaam-logo-color.svg` for light surfaces, `favicon/*` for icons).
   - Ensure `<Image>` `width` and `height` match the intrinsic aspect ratio of SVGs/images.

## Design Review & Approval Workflow

**Require explicit user approval before modifying files.**

1. **Inventory**: List existing routes (`src/app/`) and components (`src/components/`) relevant to the request.
2. **Reuse Mapping**: Map each requirement to existing components (`Breadcrumb`, `SectionTitle`, `SingleFeature`, `PricingBox`, `SingleBlog`, etc.) and typed data files (`src/types/`).
3. **Architecture & Boundary Proposal**: Present the file change list, data/props shape, Server/Client boundaries, and (for UI-facing changes) coordinate with `senior-ui-ux-designer` to include a visual representation.
4. **Approval Gate**: Wait for explicit user confirmation before writing or editing code.
5. **Verify**: Run `npm run build` after structural changes to confirm clean TypeScript compilation and static/route generation.
