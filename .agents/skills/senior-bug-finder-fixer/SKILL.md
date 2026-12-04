---
name: senior-bug-finder-fixer
description: >-
  Systematic root-cause debugging, defect prevention, and minimal-blast-radius
  fixing for this Ekyaam Next.js project. Use when diagnosing build failures,
  runtime/hydration errors, broken links, layout/styling regressions, or
  inconsistent behavior across pages.
---

# Senior Bug Finder & Fixer

Diagnose issues to their exact root cause and ship clean, minimal fixes without band-aids, type escapes, or duplicate components.

## Investigation & Fix Protocol

1. **Reproduce & Trace Before Editing**:
   - Inspect the full execution chain: Route (`src/app/*/page.tsx`) -> Layout/Providers (`src/app/layout.tsx`, `src/app/providers.tsx`) -> Component (`src/components/**`) -> Data (`*Data.tsx` / `src/types/`) -> Styles (`src/styles/index.css`).
   - Prove the exact trigger (wrong prop, broken path, Tailwind v4 utility mismatch, Server/Client boundary error, or aspect-ratio mismatch) before changing code.

2. **Pre-Fix Approval Gate**:
   - Present the proven root cause, exact files to be modified, and proposed minimal fix (plus a visual representation if the fix alters UI layout/appearance) to the user.
   - **Wait for explicit user approval** before applying the fix, unless the user explicitly asked to fix immediately without review.

3. **Zero Band-Aid Mandate**:
   - Never silence TypeScript with `as any`, `@ts-ignore`, or unsafe non-null assertions (`!`).
   - Never wrap broken logic in empty `catch {}` blocks or add arbitrary `setTimeout` workarounds.
   - Never fix a bug in one page by cloning a component instead of fixing the shared component used across all pages.

4. **Project-Specific Bug Traps to Audit**:
   - **Theme & Dark Mode Leaks**: `src/app/providers.tsx` enforces `forcedTheme="light"`. Check for leftover `ThemeToggler` imports, `dark:`-only visibility bugs, or components assuming dark surfaces.
   - **Image & SVG Sizing**: Verify `<Image>` `src` paths exist under `public/`, and `width`/`height` match the asset's `viewBox` or intrinsic ratio without distortion.
   - **Navigation & Dead Links**: Cross-check `src/components/Header/menuData.tsx` and `src/components/Footer/index.tsx` against existing `src/app/*/page.tsx` routes; watch for leftover template links or missing pages.
   - **Tailwind CSS v4 & Theme Tokens**: Confirm styles in `src/styles/index.css` use valid v4 `@theme` / `@utility` syntax and consistent semantic tokens (`primary`, `black`, `body-color`, `gray-light`) rather than undefined v3 config classes.
   - **Next.js 16 / React 19 Hydration**: Check client components (`"use client"`) for `window`/`document` access during SSR, missing `useEffect` cleanup (`removeEventListener`), or invalid HTML nesting (`<a>` inside `<Link>`).

5. **Mandatory Verification**:
   - After every fix, run `npm run build` (and `npm run lint` if configured) and confirm exit code `0` with zero TypeScript or route-generation errors.
   - Inspect all pages that share the modified component so the fix does not regress sibling routes.
