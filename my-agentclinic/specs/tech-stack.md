# AgentClinic Tech Stack Constitution

## Core Stack (Mary's Engineering Requirements)
- **Framework:** Next.js (App Router)
- **Language:** TypeScript (`strict: true`)
- **UI & Styling:** React + Tailwind CSS (modern utility-first styling, mobile-first responsive design across `sm`/`md`/`lg` breakpoints, dark/serene wellness palette)
- **Icons:** `lucide-react`
- **Testing:** Vitest (unit and integration validation)

## State & Persistence (MVP)
- **Client State & Persistence:** Pre-seeded in-memory TypeScript datasets hydrated into React Context and persisted in `localStorage` so appointments, triage updates, and agent statuses survive page reloads without requiring an external database.
- **Reset Capability:** Built-in ability to reset clinic data back to the pre-seeded baseline for predictable testing and demos.

## Browser & Quality Standards (Steve's Marketing Requirements)
- Modern evergreen browser compatibility (Chrome, Safari, Firefox, Edge).
- **Responsive Design Standards:** Mobile-first layouts that adapt cleanly across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) viewports, featuring fluid containers and grids, responsive typography and spacing, adaptive navigation, touch-friendly interactive targets, and zero unintended horizontal overflow.
- Zero TypeScript errors (`tsc --noEmit`), passing Vitest validation tests (`npm test`), and a clean production build (`next build`) before any phase is considered complete.
