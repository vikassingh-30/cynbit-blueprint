import Link from "next/link";
import { ArrowRight, Compass, Cpu, FileText, Layers } from "lucide-react";

export function ArchitecturalHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="no-print cb-hero-enter rounded-3xl border border-[#bdc9ca]/55 bg-white p-5 shadow-xs sm:p-7 lg:p-8"
    >
      <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-md border border-[#774e00]/20 bg-[#ffddb3]/60 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#291800]">
            The Blueprint — Discovery Upgrade Prototype
          </div>

          <h1
            id="hero-heading"
            className="mt-3.5 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold tracking-tight text-[#181c1d] sm:text-4xl sm:leading-[1.12]"
          >
            Turn vague inquiries into{" "}
            <span className="text-[#006067]">
              structured solution blueprints.
            </span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#3e494a] sm:text-[15px]">
            An adaptive 4-step discovery engine enhancing Cynbit&apos;s{" "}
            <strong className="text-[#181c1d]">The Blueprint</strong> inquiry
            flow — projecting deterministic service/SaaS recommendations,
            conceptual architecture, and printable briefs while preserving a
            fast Quick Inquiry path.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href="#blueprint-builder"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#006067] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#007b83] sm:text-sm"
            >
              Start Building Blueprint
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/evaluation"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#bdc9ca] bg-[#f7fafa] px-4 py-2.5 text-xs font-bold text-[#181c1d] transition hover:border-[#006067] hover:text-[#006067] sm:text-sm"
            >
              Before / After &amp; Evaluation
            </Link>
          </div>

          <p className="mt-4 text-[11px] font-semibold text-[#3e494a]">
            Grounded in 12 Cynbit Services • 3 Proprietary SaaS Products • Zero
            External AI APIs
          </p>
        </div>

        {/* Lightweight Architectural Projection Diagram */}
        <div className="lg:col-span-6">
          <div
            aria-label="Conceptual flow: business goals enter the deterministic Blueprint engine and produce service recommendations, conceptual architecture, and printable briefs"
            className="cb-blueprint-grid relative overflow-hidden rounded-2xl border border-[#bdc9ca]/60 bg-[#f7fafa] p-4 sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#3e494a]">
              <span>Requirement-to-Architecture Flow</span>
              <span className="rounded bg-white px-2 py-0.5 text-[#006067] ring-1 ring-[#006067]/20">
                Deterministic Rules
              </span>
            </div>

            {/* Responsive architectural pipeline with subtle SVG flow lines */}
            <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-center">
              {/* Inputs Column */}
              <div className="space-y-2">
                <div className="rounded-xl border border-[#bdc9ca]/70 bg-white p-2.5 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#181c1d]">
                    <Compass className="h-3.5 w-3.5 text-[#006067]" aria-hidden="true" />
                    Business Goals
                  </div>
                  <p className="mt-0.5 text-[10px] text-[#3e494a]">
                    Objectives &amp; maturity
                  </p>
                </div>
                <div className="rounded-xl border border-[#bdc9ca]/70 bg-white p-2.5 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#181c1d]">
                    <Layers className="h-3.5 w-3.5 text-[#774e00]" aria-hidden="true" />
                    Adaptive Signals
                  </div>
                  <p className="mt-0.5 text-[10px] text-[#3e494a]">
                    Workflow &amp; context
                  </p>
                </div>
              </div>

              {/* Center Engine Node + Animated SVG Connector */}
              <div className="relative flex flex-col items-center justify-center py-1">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 48"
                  className="hidden h-10 w-full sm:block"
                >
                  <path
                    d="M 8 14 L 84 24"
                    fill="none"
                    stroke="#006067"
                    strokeWidth="1.75"
                    className="cb-flow-path"
                  />
                  <path
                    d="M 8 34 L 84 24"
                    fill="none"
                    stroke="#774e00"
                    strokeWidth="1.5"
                    className="cb-flow-path"
                  />
                  <path
                    d="M 96 24 L 172 14"
                    fill="none"
                    stroke="#006067"
                    strokeWidth="1.75"
                    className="cb-flow-path"
                  />
                  <path
                    d="M 96 24 L 172 34"
                    fill="none"
                    stroke="#006067"
                    strokeWidth="1.75"
                    className="cb-flow-path"
                  />
                </svg>

                <div className="w-full rounded-xl border border-[#006067] bg-[#006067] p-3 text-center text-white shadow-xs">
                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-extrabold tracking-wide">
                    <Cpu className="h-3.5 w-3.5 text-[#ffddb3]" aria-hidden="true" />
                    Blueprint Engine
                  </div>
                  <p className="mt-0.5 text-[10px] text-white/85">
                    Explainable scoring &amp; architecture projection
                  </p>
                </div>
              </div>

              {/* Outputs Column */}
              <div className="space-y-2">
                <div className="rounded-xl border border-[#006067]/30 bg-white p-2.5 shadow-2xs">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#006067]">
                    Matched Fit
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#181c1d]">
                    Services &amp; SaaS Suite
                  </p>
                </div>
                <div className="rounded-xl border border-[#bdc9ca]/70 bg-white p-2.5 shadow-2xs">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#181c1d]">
                    <FileText className="h-3.5 w-3.5 text-[#006067]" aria-hidden="true" />
                    Architecture &amp; Brief
                  </div>
                  <p className="mt-0.5 text-[10px] text-[#3e494a]">
                    Nodes, roadmap &amp; PDF
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
