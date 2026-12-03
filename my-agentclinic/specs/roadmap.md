# AgentClinic Implementation Roadmap

Implementation is broken into **4 cohesive, verifiable phases** of work.

## Phase 1: Project Scaffold & Theme — `Complete`
- [x] Install Next.js, React, Tailwind CSS, `lucide-react`, and Vitest.
- [x] Configure `tsconfig.json`, `next.config`, `vitest.config.ts`, PostCSS/Tailwind, and a responsive base layout + typography + color tokens.
- [x] Verify `npm test`, `npm run typecheck`, and `npm run build` pass on the empty shell.

## Phase 2: Domain Model, State Store & Shared UI Shell — `Not Started`
- [ ] Define strict TypeScript interfaces for `Agent`, `Ailment`, `Therapy`, `Appointment`, and `TriageStatus`, and create realistic pre-seeded clinic data covering common AI agent ailments and restorative therapies.
- [ ] Implement `ClinicProvider` (React Context + `localStorage` persistence + reset-to-seed helper).
- [ ] Build responsive shared navigation header (with mobile-friendly Agent / Staff view switcher), status badges, cards, and adaptive layout shell.

## Phase 3: Landing Page, Agent Portal & Booking Flow — `Not Started`
- [ ] Build the responsive marketing-friendly landing page introducing AgentClinic and featured therapies.
- [ ] Build the responsive Agent Portal showing agent profiles, active ailments, therapy catalog, and upcoming appointments across mobile, tablet, and desktop layouts.
- [ ] Implement a responsive, touch-friendly interactive booking flow allowing an agent to select their profile, choose an ailment/therapy, pick a time slot, and confirm an appointment persisted immediately into the clinic store.

## Phase 4: Staff Triage Dashboard & Full Verification — `Not Started`
- [ ] Build the responsive Staff Dashboard with live KPIs, adaptive appointment queue (card/table layouts for mobile and desktop), ailment severity filtering, and status transitions (`Scheduled` → `In Therapy` → `Recovered` / `Cancelled`).
- [ ] Run Vitest validation tests (`npm test`), TypeScript typecheck (`npm run typecheck`), production build (`npm run build`), and live browser verification across all views and mobile/tablet/desktop viewports.
