import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CONTEXT_ENTRY_DEMOS = [
  {
    href: "/?service=autonomous-agents#blueprint-builder",
    kindLabel: "AI Service",
    title: "Autonomous Agents",
    description: "Pre-fills lead coordination discovery via ?service=autonomous-agents",
  },
  {
    href: "/?service=cloud-infrastructure#blueprint-builder",
    kindLabel: "Cloud Service",
    title: "Cloud Infrastructure",
    description: "Pre-fills AWS/Azure scaling discovery via ?service=cloud-infrastructure",
  },
  {
    href: "/?product=tenantease#blueprint-builder",
    kindLabel: "SaaS Product",
    title: "TenantEase",
    description: "Preserves TenantEase context via ?product=tenantease",
  },
  {
    href: "/?product=revio#blueprint-builder",
    kindLabel: "SaaS Product",
    title: "Revio",
    description: "Preserves Revio reputation context via ?product=revio",
  },
  {
    href: "/?service=llm-automation&mode=quick#blueprint-builder",
    kindLabel: "Quick Mode + Context",
    title: "LLM Automation (Quick)",
    description: "Opens Quick Inquiry with carried LLM Automation context",
  },
  {
    href: "/?service=unknown-demo#blueprint-builder",
    kindLabel: "Resilience Demo",
    title: "Invalid URL Fallback",
    description: "Demonstrates graceful handling of malformed ?service= parameters",
  },
] as const;

export function ContextEntryStrip() {
  return (
    <section
      id="context-entry"
      aria-labelledby="context-entry-heading"
      className="no-print scroll-mt-20 rounded-3xl border border-[#bdc9ca]/45 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#774e00]">
            Proposed Integration Behavior
          </p>
          <h2
            id="context-entry-heading"
            className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-[#181c1d] sm:text-2xl"
          >
            Context-Aware Entry Simulation
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-[#3e494a]">
            On <span className="font-semibold">cynbit.in</span>, links from{" "}
            <code>/products</code> and <code>/contact</code> currently drop
            which offering a visitor clicked. Try these simulated entry links to
            verify URL context carryover:
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CONTEXT_ENTRY_DEMOS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex min-h-[44px] flex-col justify-between rounded-2xl border border-[#bdc9ca]/50 bg-[#f7fafa] p-4 transition hover:border-[#006067] hover:bg-white"
          >
            <div>
              <span className="inline-block rounded-full bg-[#f1f4f4] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#006067]">
                {item.kindLabel}
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold text-[#181c1d] group-hover:text-[#006067]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#3e494a]">
                {item.description}
              </p>
            </div>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#006067]">
              Launch with context
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
