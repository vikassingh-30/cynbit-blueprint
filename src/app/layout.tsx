import type { Metadata } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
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
  title: "Cynbit Blueprint — Project Discovery & Requirement Builder (Prototype)",
  description:
    "Independent technical assessment prototype proposing an optional guided project discovery experience for Cynbit Technologies' The Blueprint inquiry flow.",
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
          href="#blueprint-builder"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[#006067] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white focus:shadow-md"
        >
          Skip to The Blueprint workspace
        </a>
        <div
          role="region"
          aria-label="Prototype disclaimer"
          className="border-b border-[#774e00]/15 bg-[#ffddb3]/65 px-4 py-2 text-center text-xs font-medium text-[#291800]"
        >
          <span className="font-bold uppercase tracking-wider">
            Assessment Prototype
          </span>{" "}
          — Independent developer assessment project inspired by{" "}
          <span className="font-semibold">cynbit.in</span>. Not an official
          Cynbit Technologies service; no inquiries are transmitted or stored.
        </div>
        {children}
      </body>
    </html>
  );
}
