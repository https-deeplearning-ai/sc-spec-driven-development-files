import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const globalsCss = readFileSync(
  resolve(process.cwd(), "src/app/globals.css"),
  "utf8",
);

describe("Serene Wellness Sanctuary theme tokens", () => {
  it("imports Tailwind CSS v4", () => {
    expect(globalsCss).toContain('@import "tailwindcss";');
  });

  it("defines light-first root palette and status variables", () => {
    const requiredTokens = [
      "--surface-ivory: #fafaf7;",
      "--surface-card: #ffffff;",
      "--surface-sage: #f0f7f4;",
      "--ink-primary: #132a25;",
      "--accent-teal: #0d9488;",
      "--accent-mint: #ccfbf1;",
      "--border-soft: #dce8e4;",
      "--status-calm: #10b981;",
      "--status-caution: #f59e0b;",
      "--status-urgent: #ef4444;",
    ];

    for (const token of requiredTokens) {
      expect(globalsCss).toContain(token);
    }
  });

  it("defines dark mode overrides under prefers-color-scheme: dark", () => {
    expect(globalsCss).toContain("@media (prefers-color-scheme: dark)");
    expect(globalsCss).toContain("--surface-ivory: #0c1715;");
    expect(globalsCss).toContain("--accent-teal: #14b8a6;");
  });

  it("maps theme colors and fonts in @theme inline", () => {
    expect(globalsCss).toContain("@theme inline");
    expect(globalsCss).toContain("--color-background: var(--surface-ivory);");
    expect(globalsCss).toContain("--color-primary: var(--accent-teal);");
    expect(globalsCss).toContain("--font-sans:");
    expect(globalsCss).toContain("--font-mono:");
  });
});
