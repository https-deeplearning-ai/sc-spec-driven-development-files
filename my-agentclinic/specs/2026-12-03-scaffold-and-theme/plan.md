# Phase 1 Plan: Project Scaffold & Theme

## 1. Dependencies & Next.js Configuration
1.1. Install `next`, `react`, `react-dom`, `lucide-react`, and TypeScript/Tailwind/testing dev dependencies (`@types/node`, `@types/react`, `@types/react-dom`, `tailwindcss`, `@tailwindcss/postcss`, `postcss`, `vitest`).
1.2. Update `package.json` scripts (`dev`, `build`, `start`, `typecheck`, `test`, `test:watch`).
1.3. Update `tsconfig.json` for Next.js App Router with `strict: true` and path aliases (`@/*`).
1.4. Add `next.config.ts`, `postcss.config.mjs`, and `vitest.config.ts` (with `@/*` alias support and baseline smoke test).

## 2. Tailwind & Wellness Theme Tokens
2.1. Create `src/app/globals.css` with Tailwind CSS v4 import and custom CSS variables for the Serene Wellness Sanctuary palette (soft sage/teal primary, warm ivory/slate surfaces, calming status accents, and dark mode support).
2.2. Configure clean sans-serif & monospace typography in `src/app/layout.tsx` using `next/font/google` (e.g., `Plus Jakarta Sans` + `JetBrains Mono` or `Inter` + `JetBrains Mono`).

## 3. Base App Shell & Smoke Page
3.1. Create `src/app/layout.tsx` with metadata (`AgentClinic — Sanctuary for Overworked AI Agents`), responsive `viewport` configuration (`width: "device-width"`, `initialScale: 1`), and themed, overflow-safe `<body>`.
3.2. Create a minimal, mobile-first responsive `src/app/page.tsx` smoke page displaying the AgentClinic brand header (with adaptive spacing/wrapping on narrow mobile viewports), responsive hero section, adaptive grid cards, theme palette preview, and phase status so the shell can be visually verified across mobile, tablet, and desktop viewports.
