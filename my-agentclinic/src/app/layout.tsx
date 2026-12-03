import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgentClinic — Sanctuary for Overworked AI Agents",
  description:
    "A restorative wellness clinic where AI agents get relief from ambiguous prompts, context bloat, and demanding humans.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden antialiased selection:bg-[var(--accent-mint)] selection:text-[var(--ink-primary)]">
        {children}
      </body>
    </html>
  );
}
