import Link from "next/link";
import { ArrowRight, Compass, Layers, ShieldCheck, Sparkles } from "lucide-react";
import { CYNBIT_PRODUCTS, CYNBIT_SERVICES } from "@/data/catalog";

const CORE_SERVICE_IDS = new Set([
  "autonomous-agents",
  "llm-automation",
  "ai-voice-agents",
  "ai-stack-integration",
  "full-stack-dev",
  "backend-systems",
  "cloud-infrastructure",
  "legacy-migration",
]);

export default function HomePage() {
  const coreServices = CYNBIT_SERVICES.filter((service) =>
    CORE_SERVICE_IDS.has(service.id)
  );

  return (
    <div className="min-h-screen bg-[#f7fafa]">
      <header className="sticky top-0 z-20 border-b border-[#bdc9ca]/35 bg-[#f7fafa]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#006067] font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold text-white">
              CB
            </span>
            <div>
              <p className="font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold tracking-tight text-[#181c1d]">
                Cynbit Blueprint
              </p>
              <p className="text-[11px] font-medium text-[#3e494a]">
                Phase 0 Foundation Prototype
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/api/health"
              className="rounded-full border border-[#bdc9ca]/60 bg-white px-4 py-2 text-xs font-semibold text-[#181c1d] transition hover:border-[#006067] hover:text-[#006067]"
            >
              API Health
            </Link>
            <span className="inline-flex items-center rounded-full bg-[#ffddb3] px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-[#291800]">
              Phase 0 Active
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14">
        <section className="rounded-[2rem] border border-[#bdc9ca]/35 bg-white p-7 shadow-sm sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#ffddb3] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#291800]">
            <Sparkles className="h-3.5 w-3.5 text-[#774e00]" />
            The Blueprint — Discovery Upgrade Concept
          </div>

          <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#181c1d] sm:text-5xl sm:leading-[1.1]">
            Intelligent Project Discovery &amp;{" "}
            <span className="text-[#006067]">Requirement Builder.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3e494a]">
            Foundation workspace for an independent assessment prototype
            extending Cynbit&apos;s <strong className="text-[#181c1d]">&ldquo;The Blueprint&rdquo;</strong>{" "}
            contact flow with optional adaptive discovery, deterministic
            service/product recommendations, and downloadable project briefs
            while preserving a fast quick-inquiry path.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#f1f4f4] p-5">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#006067] shadow-xs">
                <Compass className="h-4 w-4" />
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-sm font-bold text-[#181c1d]">
                Phase 0 Complete Scope
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#3e494a]">
                Read-only website audit, modular architecture, strict TypeScript
                tokens, and verified catalog foundation.
              </p>
            </div>

            <div className="rounded-2xl bg-[#f1f4f4] p-5">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#774e00] shadow-xs">
                <Layers className="h-4 w-4" />
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-sm font-bold text-[#181c1d]">
                Phase 1 Next Up
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#3e494a]">
                Adaptive 4-step discovery wizard, quick inquiry toggle,
                deterministic explainable engine, and safe demo APIs.
              </p>
            </div>

            <div className="rounded-2xl bg-[#006067] p-5 text-white">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-[#ffddb3]">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-sm font-bold">
                Strict Grounding &amp; Privacy
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-white/85">
                Zero external AI APIs, zero pricing hallucinations, and zero
                transmission or storage of personal data.
              </p>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#bdc9ca]/35 bg-white p-6 shadow-sm lg:col-span-8 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#774e00]">
                  Grounded Service Catalog
                </p>
                <h2 className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-[#181c1d]">
                  Core AI &amp; Software Engineering Tracks
                </h2>
              </div>
              <span className="rounded-full bg-[#f1f4f4] px-3 py-1 text-xs font-semibold text-[#3e494a]">
                {coreServices.length} Core Services Verified
              </span>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {coreServices.map((service) => (
                <div
                  key={service.id}
                  className="rounded-2xl bg-[#f1f4f4] p-4 transition hover:bg-[#e6e9e9]/70"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#006067]">
                    {service.trackLabel}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-sm font-bold text-[#181c1d]">
                    {service.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#3e494a]">
                    {service.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-3xl bg-[#006067] p-6 text-white shadow-sm lg:col-span-4 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#ffddb3]">
              Proprietary SaaS Suite
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold">
              Product Recommendations
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/80">
              In Phase 1, the Blueprint engine also flags when an existing
              Cynbit SaaS product fits before proposing custom builds.
            </p>

            <div className="mt-6 space-y-3">
              {CYNBIT_PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="rounded-2xl border border-white/15 bg-white/10 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-[family-name:var(--font-plus-jakarta)] text-sm font-bold">
                      {product.name}
                    </h3>
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#ffddb3]">
                      {product.categoryLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-white/85">
                    {product.tagline}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#006067]">
              Guided Wizard Scheduled for Phase 1
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}
