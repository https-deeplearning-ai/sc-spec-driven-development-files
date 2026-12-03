# Phase 1 Requirements: Project Scaffold & Theme

## Context
- **Constitutional References:** [specs/mission.md](../mission.md), [specs/tech-stack.md](../tech-stack.md), [specs/roadmap.md](../roadmap.md).
- **Branch:** `feat/phase-1-scaffold-and-theme`
- **Stakeholder Alignment:**
  - **Mary (Engineering):** Reliable Next.js App Router + strict TypeScript foundation.
  - **Steve (Marketing):** Attractive, calming modern-browser aesthetic from day one.

## Scope (In Scope)
- Next.js App Router + React + TypeScript (`strict: true`) setup in the existing repository.
- Vitest test runner configuration (`vitest.config.ts`, `test` / `test:watch` scripts in `package.json`, and baseline smoke test).
- Tailwind CSS + PostCSS configuration with a **Serene Wellness Sanctuary** theme:
  - Soft sage/teal primary tones (`#0d9488` / `#14b8a6`)
  - Warm ivory / soft slate backgrounds (`#fafaf9` / `#f8fafc`)
  - Clean sans-serif + monospace typography
  - Light-first palette with dark mode CSS variable support
- Minimal root `layout.tsx` and smoke `page.tsx` confirming styles and icons render cleanly.

## Out of Scope (Deferred to Later Phases)
- Domain models & seed data (Phase 2)
- `ClinicProvider` / `localStorage` state (Phase 3)
- Full Landing Page, Agent Portal, Booking Flow, and Staff Dashboard (Phases 4–6)

## Decisions
- Use Next.js App Router with `src/app/` directory structure.
- Remove or retire the legacy `src/index.ts` placeholder once `src/app/` is active.
