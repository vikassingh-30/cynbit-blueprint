"use client";

import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { useMotionPreference } from "./MotionProvider";

export function Navbar() {
  const { prefersReducedMotion, toggleReducedMotion } = useMotionPreference();

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#bdc9ca]/40 bg-[#f7fafa]/98">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-3">
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-lg pr-2 text-left"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#006067] font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold text-white shadow-xs sm:h-9 sm:w-9 sm:text-sm">
              CB
            </span>
            <div>
              <span className="block font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold tracking-tight text-[#181c1d] sm:text-base">
                Cynbit Blueprint
              </span>
              <span className="block text-[11px] font-medium text-[#3e494a]">
                Discovery &amp; Architecture Prototype
              </span>
            </div>
          </Link>

          <Link
            href="/#blueprint-builder"
            className="inline-flex min-h-[36px] shrink-0 items-center whitespace-nowrap rounded-full bg-[#006067] px-3.5 py-1 text-xs font-bold text-white transition hover:bg-[#007b83] sm:hidden"
          >
            Start Building
          </Link>
        </div>

        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center gap-x-1 gap-y-1 sm:gap-1.5"
        >
          <Link
            href="/#blueprint-builder"
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-lg px-2 py-1 text-xs font-semibold text-[#3e494a] transition hover:bg-[#f1f4f4] hover:text-[#181c1d] sm:min-h-[38px] sm:px-2.5"
          >
            Blueprint
          </Link>
          <Link
            href="/#showcase"
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-lg px-2 py-1 text-xs font-semibold text-[#3e494a] transition hover:bg-[#f1f4f4] hover:text-[#181c1d] sm:min-h-[38px] sm:px-2.5"
          >
            Capabilities
          </Link>
          <Link
            href="/#context-entry"
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-lg px-2 py-1 text-xs font-semibold text-[#3e494a] transition hover:bg-[#f1f4f4] hover:text-[#181c1d] sm:min-h-[38px] sm:px-2.5"
          >
            Context
          </Link>
          <Link
            href="/evaluation"
            prefetch={false}
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-lg px-2 py-1 text-xs font-semibold text-[#3e494a] transition hover:bg-[#f1f4f4] hover:text-[#181c1d] sm:min-h-[38px] sm:px-2.5"
          >
            Evaluation
          </Link>

          <button
            type="button"
            onClick={toggleReducedMotion}
            aria-pressed={prefersReducedMotion}
            title="Toggle interface motion preference"
            className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-[#bdc9ca]/65 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#3e494a] transition hover:border-[#006067] hover:text-[#181c1d] sm:min-h-[38px]"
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
            className="hidden min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-full bg-[#006067] px-4 py-1.5 text-xs font-bold text-white transition hover:bg-[#007b83] sm:inline-flex"
          >
            Start Building
          </Link>
        </nav>
      </div>
    </header>
  );
}
