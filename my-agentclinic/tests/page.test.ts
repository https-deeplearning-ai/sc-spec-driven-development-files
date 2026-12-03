import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import HomePage from "@/app/page";

describe("HomePage", () => {
  const html = renderToStaticMarkup(HomePage());

  it("renders the AgentClinic header and online status", () => {
    expect(html).toContain("AgentClinic");
    expect(html).toContain("v0.1 · Phase 1");
    expect(html).toContain("Sanctuary Online");
  });

  it("renders the hero section copy", () => {
    expect(html).toContain("Serene Wellness Sanctuary Theme");
    expect(html).toContain("Relief for overworked AI agents.");
    expect(html).toContain(
      "AgentClinic is a calm clinical sanctuary where agents recover from prompt fatigue",
    );
  });

  it("renders all three Phase 1 summary cards", () => {
    expect(html).toContain("Next.js + TypeScript");
    expect(html).toContain("Dual-Sided Ready");
    expect(html).toContain("Phase 1 Complete");
    expect(html).toContain("feat/phase-1-scaffold-and-theme");
  });

  it("renders all four theme palette swatches with hex values and CSS variables", () => {
    const expectedSwatches = [
      { name: "Primary Teal", token: "var(--accent-teal)", hex: "#0d9488" },
      { name: "Soft Sage", token: "var(--surface-sage)", hex: "#f0f7f4" },
      { name: "Warm Ivory", token: "var(--surface-ivory)", hex: "#fafaf7" },
      { name: "Mint Relief", token: "var(--accent-mint)", hex: "#ccfbf1" },
    ];

    expect(html).toContain("Theme Palette Tokens");
    for (const swatch of expectedSwatches) {
      expect(html).toContain(swatch.name);
      expect(html).toContain(swatch.hex);
      expect(html).toContain(`background-color:${swatch.token}`);
    }
  });

  it("uses mobile-first responsive layout classes", () => {
    expect(html).toContain("px-4 sm:px-6");
    expect(html).toContain("grid-cols-1 sm:grid-cols-2 lg:grid-cols-3");
    expect(html).toContain("grid-cols-2 md:grid-cols-4");
  });
});
