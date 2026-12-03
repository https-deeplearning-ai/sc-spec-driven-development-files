import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/app/globals.css", () => ({}));

import RootLayout, { metadata } from "@/app/layout";

describe("RootLayout", () => {
  it("exports AgentClinic metadata", () => {
    expect(metadata.title).toBe("AgentClinic — Sanctuary for Overworked AI Agents");
    expect(metadata.description).toContain("restorative wellness clinic");
  });

  it("wraps children in an English html document with themed body classes", () => {
    const html = renderToStaticMarkup(
      RootLayout({
        children: createElement("main", null, "Sanctuary Content"),
      }),
    );

    expect(html).toContain('<html lang="en">');
    expect(html).toContain("min-h-screen antialiased");
    expect(html).toContain("<main>Sanctuary Content</main>");
  });
});
