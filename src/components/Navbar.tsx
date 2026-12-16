import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#bdc9ca]/40 bg-[#f7fafa]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-3.5">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full pr-2 text-left"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#006067] font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold text-white sm:h-9 sm:w-9 sm:text-sm">
              CB
            </span>
            <div>
              <span className="block font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold tracking-tight text-[#181c1d] sm:text-base">
                Cynbit Blueprint
              </span>
              <span className="block text-[11px] font-medium text-[#3e494a]">
                Project Discovery Prototype
              </span>
            </div>
          </Link>

          <Link
            href="/api/health"
            className="inline-flex min-h-[36px] items-center rounded-full border border-[#bdc9ca]/60 bg-white px-3 py-1 text-xs font-semibold text-[#181c1d] transition hover:border-[#006067] hover:text-[#006067] sm:hidden"
          >
            API Health
          </Link>
        </div>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1.5 overflow-x-auto sm:gap-3"
        >
          <a
            href="#blueprint-builder"
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold text-[#3e494a] transition hover:bg-[#f1f4f4] hover:text-[#181c1d] sm:min-h-[40px] sm:px-3"
          >
            The Blueprint
          </a>
          <a
            href="#context-entry"
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold text-[#3e494a] transition hover:bg-[#f1f4f4] hover:text-[#181c1d] sm:min-h-[40px] sm:px-3"
          >
            Context Entry
          </a>
          <a
            href="#how-it-works"
            className="inline-flex min-h-[36px] shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold text-[#3e494a] transition hover:bg-[#f1f4f4] hover:text-[#181c1d] sm:min-h-[40px] sm:px-3"
          >
            How It Works
          </a>
          <Link
            href="/api/health"
            className="hidden min-h-[40px] shrink-0 items-center rounded-full border border-[#bdc9ca]/60 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#181c1d] transition hover:border-[#006067] hover:text-[#006067] sm:inline-flex"
          >
            API Health
          </Link>
        </nav>
      </div>
    </header>
  );
}
