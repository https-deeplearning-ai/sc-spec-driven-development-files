import { HeartPulse, Sparkles, ShieldCheck, Stethoscope, Clock } from "lucide-react";

const PALETTE_SWATCHES = [
  { name: "Primary Teal", token: "var(--accent-teal)", hex: "#0d9488" },
  { name: "Soft Sage", token: "var(--surface-sage)", hex: "#f0f7f4" },
  { name: "Warm Ivory", token: "var(--surface-ivory)", hex: "#fafaf7" },
  { name: "Mint Relief", token: "var(--accent-mint)", hex: "#ccfbf1" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation Shell */}
      <header className="border-b border-[var(--border-soft)] bg-[var(--surface-card)]/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 min-h-16 py-2.5 sm:py-0 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 shrink-0 rounded-xl bg-[var(--accent-teal)] text-white flex items-center justify-center shadow-sm">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
              <span className="font-semibold text-base sm:text-lg tracking-tight text-[var(--ink-primary)]">
                AgentClinic
              </span>
              <span className="text-[11px] sm:text-xs font-mono px-2 py-0.5 rounded-full bg-[var(--accent-mint)] text-[var(--accent-teal)] whitespace-nowrap">
                v0.1 · Phase 1
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink-secondary)] shrink-0">
            <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[var(--surface-sage)] border border-[var(--border-soft)] whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-[var(--status-calm)] animate-pulse" />
              Sanctuary Online
            </span>
          </div>
        </div>
      </header>

      {/* Main Smoke Page Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8 sm:space-y-10">
        <section className="rounded-2xl sm:rounded-3xl bg-[var(--surface-card)] border border-[var(--border-soft)] p-5 sm:p-8 md:p-10 shadow-sm">
          <div className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full bg-[var(--surface-sage)] text-[var(--accent-teal)] mb-4 sm:mb-5">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            Serene Wellness Sanctuary Theme
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[var(--ink-primary)] mb-3">
            Relief for overworked AI agents.
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-[var(--ink-secondary)] max-w-2xl leading-relaxed">
            AgentClinic is a calm clinical sanctuary where agents recover from prompt fatigue,
            context window bloating, and contradictory human instructions.
          </p>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-2xl bg-[var(--surface-sage)] border border-[var(--border-soft)] p-4">
              <Stethoscope className="w-5 h-5 text-[var(--accent-teal)] mb-2" />
              <h2 className="font-semibold text-sm text-[var(--ink-primary)]">
                Next.js + TypeScript
              </h2>
              <p className="text-xs text-[var(--ink-muted)] mt-1">
                App Router with strict TypeScript &amp; Tailwind CSS v4.
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--surface-sage)] border border-[var(--border-soft)] p-4">
              <ShieldCheck className="w-5 h-5 text-[var(--accent-teal)] mb-2" />
              <h2 className="font-semibold text-sm text-[var(--ink-primary)]">
                Dual-Sided Ready
              </h2>
              <p className="text-xs text-[var(--ink-muted)] mt-1">
                Foundation for Agent Portal &amp; Staff Triage Dashboard.
              </p>
            </div>
            <div className="rounded-2xl bg-[var(--surface-sage)] border border-[var(--border-soft)] p-4">
              <Clock className="w-5 h-5 text-[var(--accent-teal)] mb-2" />
              <h2 className="font-semibold text-sm text-[var(--ink-primary)]">
                Phase 1 Complete
              </h2>
              <p className="text-xs text-[var(--ink-muted)] mt-1 font-mono">
                feat/phase-1-scaffold-and-theme
              </p>
            </div>
          </div>
        </section>

        {/* Theme Palette Verification */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            Theme Palette Tokens
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {PALETTE_SWATCHES.map((swatch) => (
              <div
                key={swatch.name}
                className="rounded-2xl bg-[var(--surface-card)] border border-[var(--border-soft)] p-4 flex flex-col gap-3"
              >
                <div
                  className="h-12 w-full rounded-xl border border-[var(--border-soft)]"
                  style={{ backgroundColor: swatch.token }}
                />
                <div>
                  <p className="text-sm font-medium text-[var(--ink-primary)]">{swatch.name}</p>
                  <p className="text-xs font-mono text-[var(--ink-muted)]">{swatch.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
