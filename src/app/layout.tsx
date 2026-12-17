import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Cynbit Blueprint — Project Discovery & Solution Architect (Prototype)",
  description:
    "Independent technical assessment prototype enhancing Cynbit Technologies' The Blueprint inquiry flow with guided discovery, conceptual solution architecture, and structured project briefs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-[#f7fafa] text-[#181c1d] antialiased">
        <a
          href="#main-content"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#006067] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-md"
        >
          Skip to main content
        </a>
        <div
          role="region"
          aria-label="Prototype disclaimer"
          className="no-print border-b border-[#774e00]/15 bg-[#ffddb3]/60 px-3 py-1.5 text-center text-[11px] font-medium text-[#291800] sm:px-4 sm:text-xs"
        >
          <span className="font-bold uppercase tracking-wider">
            Assessment Prototype
          </span>{" "}
          — Inspired by{" "}
          <span className="font-semibold">cynbit.in</span>. Temporary
          stateless API processing only; simulated inquiries never transmit to
          Cynbit or save on servers; optional local drafts store non-sensitive
          selections only.
        </div>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
