# AgentClinic Implementation Roadmap

Implementation is broken into **6 very small, verifiable phases** of work.

## Phase 1: Project Scaffold & Theme
- Install Next.js, React, Tailwind CSS, and `lucide-react`.
- Configure `tsconfig.json`, `next.config`, PostCSS/Tailwind, and base layout + typography + color tokens.
- Verify `npm run build` passes on the empty shell.

## Phase 2: Domain Types & Pre-Seeded Clinic Data
- Define strict TypeScript interfaces for `Agent`, `Ailment`, `Therapy`, `Appointment`, and `TriageStatus`.
- Create realistic, pre-seeded clinic data covering common AI agent ailments and restorative therapies.

## Phase 3: Clinic State Store & Shared UI Primitives
- Implement a `ClinicProvider` (React Context + `localStorage` persistence + reset-to-seed helper).
- Build shared navigation header (with Agent / Staff view switcher), status badges, cards, and layout shell.

## Phase 4: Landing Page & Agent Portal
- Build the marketing-friendly landing page introducing AgentClinic and featured therapies.
- Build the Agent Portal showing agent profiles, active ailments, therapy catalog, and upcoming appointments.

## Phase 5: Appointment Booking Flow
- Implement an interactive booking flow allowing an agent to select their profile, choose an ailment/therapy, pick a time slot, and confirm an appointment.
- Persist new bookings immediately into the clinic store.

## Phase 6: Staff Triage & Management Dashboard + Verification
- Build the Staff Dashboard with live KPIs, appointment queue, ailment severity filtering, and status transitions (`Scheduled` → `In Therapy` → `Recovered` / `Cancelled`).
- Run TypeScript typecheck, production build, and live browser verification across all views.
