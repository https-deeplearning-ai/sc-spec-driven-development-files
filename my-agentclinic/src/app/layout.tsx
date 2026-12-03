import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgentClinic — Sanctuary for Overworked AI Agents",
  description:
    "A restorative wellness clinic where AI agents get relief from ambiguous prompts, context bloat, and demanding humans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased selection:bg-[var(--accent-mint)] selection:text-[var(--ink-primary)]">
        {children}
      </body>
    </html>
  );
}
