"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useMotionPreference } from "./MotionProvider";

export function Navbar() {
  const { prefersReducedMotion, toggleReducedMotion } = useMotionPreference();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const updateScroll = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(ratio);
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#bdc9ca]/40 bg-[#f7fafa]/98">
      <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-3 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-3">
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg pr-1 text-left"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#041b1e] font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold text-[#ffddb3] shadow-xs sm:h-9 sm:w-9 sm:text-sm">
              CB
            </span>
            <div>
              <span className="block font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold tracking-tight text-[#181c1d] sm:text-base">
                Cynbit Blueprint
              </span>
              <span className="hidden text-[11px] font-medium text-[#3e494a] sm:block">
                Discovery &amp; Architecture Prototype
              </span>
            </div>
          </Link>

          <Link
            href="/#blueprint-builder"
            className="inline-flex min-h-[34px] shrink-0 items-center whitespace-nowrap rounded-full bg-[#006067] px-3 py-1 text-[11px] font-bold text-white transition hover:bg-[#007b83] sm:hidden"
          >
            Start Building
          </Link>
        </div>

        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center justify-between gap-x-0.5 gap-y-1 sm:justify-end sm:gap-1.5"
        >
          <Link
            href="/#scroll-story"
            className="inline-flex min-h-[32px] shrink-0 items-center rounded-lg px-1.5 py-1 text-[11px] font-semibold text-[#3e494a] transition hover:bg-[#e6f2f3]/60 hover:text-[#00454a] sm:min-h-[38px] sm:px-2.5 sm:text-xs"
          >
            Process
          </Link>
          <Link
            href="/#blueprint-builder"
            className="inline-flex min-h-[32px] shrink-0 items-center rounded-lg px-1.5 py-1 text-[11px] font-semibold text-[#3e494a] transition hover:bg-[#e6f2f3]/60 hover:text-[#00454a] sm:min-h-[38px] sm:px-2.5 sm:text-xs"
          >
            Builder
          </Link>
          <Link
            href="/#showcase"
            className="inline-flex min-h-[32px] shrink-0 items-center rounded-lg px-1.5 py-1 text-[11px] font-semibold text-[#3e494a] transition hover:bg-[#e6f2f3]/60 hover:text-[#00454a] sm:min-h-[38px] sm:px-2.5 sm:text-xs"
          >
            Capabilities
          </Link>
          <Link
            href="/#context-entry"
            className="inline-flex min-h-[32px] shrink-0 items-center rounded-lg px-1.5 py-1 text-[11px] font-semibold text-[#3e494a] transition hover:bg-[#e6f2f3]/60 hover:text-[#00454a] sm:min-h-[38px] sm:px-2.5 sm:text-xs"
          >
            Context
          </Link>
          <Link
            href="/evaluation"
            prefetch={false}
            className="inline-flex min-h-[32px] shrink-0 items-center rounded-lg px-1.5 py-1 text-[11px] font-semibold text-[#3e494a] transition hover:bg-[#e6f2f3]/60 hover:text-[#00454a] sm:min-h-[38px] sm:px-2.5 sm:text-xs"
          >
            Evaluation
          </Link>

          <button
            type="button"
            onClick={toggleReducedMotion}
            aria-pressed={prefersReducedMotion}
            title="Toggle interface motion preference"
            className="inline-flex min-h-[32px] shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#bdc9ca]/65 bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#3e494a] transition hover:border-[#006067] hover:text-[#181c1d] sm:min-h-[38px] sm:px-2.5 sm:text-[11px]"
          >
            {prefersReducedMotion ? (
              <Play className="h-3 w-3 text-[#006067]" aria-hidden="true" />
            ) : (
              <Pause className="h-3 w-3 text-[#006067]" aria-hidden="true" />
            )}
            <span>{prefersReducedMotion ? "Motion: Off" : "Motion: On"}</span>
          </button>

          <Link
            href="/#blueprint-builder"
            className="hidden min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-full bg-[#006067] px-4 py-1.5 text-xs font-bold text-white shadow-xs transition hover:-translate-y-0.5 hover:bg-[#007b83] hover:shadow-md sm:inline-flex"
          >
            Start Building
          </Link>
        </nav>
      </div>

      {/* Continuous scroll progress indicator track */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full overflow-hidden bg-[#bdc9ca]/25"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#006067] via-[#0d9488] to-[#b45309] transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>
    </header>
  );
}
