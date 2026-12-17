"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Compass,
  Cpu,
  FileDown,
  FileCheck2,
  GitBranch,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { useMotionPreference } from "./MotionProvider";

const CONTEXT_EXAMPLES = [
  {
    id: "tenantease",
    param: "?product=tenantease",
    kind: "SaaS Product",
    mappedGoal: "Property units, tenant records & rent tracking",
    href: "/?product=tenantease#blueprint-builder",
  },
  {
    id: "revio",
    param: "?product=revio",
    kind: "SaaS Product",
    mappedGoal: "Multi-branch review sync & sentiment governance",
    href: "/?product=revio#blueprint-builder",
  },
  {
    id: "llm-automation",
    param: "?service=llm-automation",
    kind: "AI Service",
    mappedGoal: "Manual PDFs, invoices & intake automation",
    href: "/?service=llm-automation#blueprint-builder",
  },
  {
    id: "invalid",
    param: "?service=unknown-demo",
    kind: "Fallback Guard",
    mappedGoal: "Ignored gracefully with inline notice (no crash)",
    href: "/?service=unknown-demo#blueprint-builder",
  },
] as const;

const ADAPTIVE_BRANCHES = [
  {
    id: "docs",
    label: "Document AI",
    activeCount: "2 branches active",
    prunedCount: "5 pruned",
    shownQuestions: [
      "Primary workflow bottleneck (PDFs / knowledge / sync)",
      "Current workspace tools (Spreadsheets / CRM / Custom SaaS)",
    ],
    hiddenNote: "Hides property unit, review platform & career fields",
  },
  {
    id: "property",
    label: "Property Ops",
    activeCount: "1 branch active",
    prunedCount: "6 pruned",
    shownQuestions: [
      "Property management scope (Units / Onboarding / Custom portal)",
    ],
    hiddenNote: "Prunes stale document, voice & cloud fields automatically",
  },
  {
    id: "unsure",
    label: "Not Sure Yet",
    activeCount: "1 exploratory branch",
    prunedCount: "Insufficient guard ready",
    shownQuestions: [
      "Closest operational pain area (Plain business language)",
    ],
    hiddenNote: "Triggers insufficient-information safeguard if still sparse",
  },
] as const;

const SCORE_FACTORS = [
  { label: "Document processing objective", pts: 46, max: 50 },
  { label: "PDFs, invoices & forms bottleneck", pts: 20, max: 50 },
  { label: "Manual spreadsheet & email maturity", pts: 20, max: 50 },
  { label: "Eliminate manual work priority", pts: 6, max: 50 },
] as const;

const BENTO_ARCH_NODES = [
  { id: "n1", stage: "01", label: "Intake", detail: "Manual PDFs & emails" },
  { id: "n2", stage: "02", label: "Extract", detail: "Structured parser + rules" },
  { id: "n3", stage: "03", label: "Escalation", detail: "Conditional human review" },
  { id: "n4", stage: "04", label: "Write-Back", detail: "Validated CRM / ERP sync" },
] as const;

export function InteractiveBentoShowcase() {
  const { prefersReducedMotion } = useMotionPreference();
  const sectionRef = useRef<HTMLElement | null>(null);

  const [ctxIdx, setCtxIdx] = useState(0);
  const [branchId, setBranchId] = useState<string>("docs");
  const [scoreAnimated, setScoreAnimated] = useState(true);
  const [miniNodeId, setMiniNodeId] = useState<string>("n3");
  const [reductionPct, setReductionPct] = useState<30 | 45 | 60>(45);
  const [reportTab, setReportTab] = useState<"md" | "pdf" | "json">("md");

  const activeCtx = CONTEXT_EXAMPLES[ctxIdx]!;
  const activeBranch =
    ADAPTIVE_BRANCHES.find((b) => b.id === branchId) ?? ADAPTIVE_BRANCHES[0];
  const activeMiniNode =
    BENTO_ARCH_NODES.find((n) => n.id === miniNodeId) ?? BENTO_ARCH_NODES[0];

  const recoveredHrs = Math.round(165 * (reductionPct / 100) * 10) / 10;
  const remainingHrs = Math.round((165 - recoveredHrs) * 10) / 10;
  const recoveredInr = Math.round(recoveredHrs * 500);

  useEffect(() => {
    const reducedDom =
      prefersReducedMotion ||
      document.documentElement.getAttribute("data-motion") === "reduced";
    if (reducedDom || window.innerWidth < 640) return;

    const root = sectionRef.current;
    if (!root) return;

    let cancelled = false;
    let revertFn: (() => void) | undefined;

    const initScroll = async () => {
      const g = (await import("@/lib/motion/gsapConfig")).getGsapWithScrollTrigger();
      if (cancelled || !g || !root) return;

      const ctx = g.gsap.context(() => {
        g.gsap.from(".bento-tile", {
          y: 28,
          scale: 0.97,
          duration: 0.55,
          stagger: 0.09,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: root,
            start: "top 84%",
            once: true,
          },
        });
      }, root);

      revertFn = () => ctx.revert();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          void initScroll();
        }
      },
      { rootMargin: "260px" }
    );
    observer.observe(root);

    return () => {
      cancelled = true;
      observer.disconnect();
      revertFn?.();
    };
  }, [prefersReducedMotion]);

  function handleReplayScores() {
    if (prefersReducedMotion) return;
    setScoreAnimated(false);
    window.setTimeout(() => setScoreAnimated(true), 60);
  }

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      aria-labelledby="bento-showcase-heading"
      className="no-print cb-hero-cosmos scroll-mt-20 border-y border-[#0f5f66]/45 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div
          id="showcase"
          className="scroll-mt-20 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#5eead4]">
              Interactive Capability Modules
            </p>
            <h2
              id="bento-showcase-heading"
              className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-white sm:text-3xl"
            >
              Six live demonstrations of how The Blueprint operates
            </h2>
          </div>
          <Link
            href="/evaluation"
            prefetch={false}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#5eead4]/45 bg-[#06282c] px-4 py-1.5 text-xs font-bold text-[#5eead4] transition hover:bg-[#5eead4] hover:text-[#041b1e]"
          >
            Inspect 24-scenario benchmark evidence
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Tile 1: Context Preservation Flow */}
          <article className="bento-tile cb-spotlight-card flex flex-col justify-between rounded-3xl border border-white/15 bg-[#06282c]/95 p-5 shadow-md">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5eead4]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  01 Context Preservation
                </span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-[#ffddb3]">
                  URL + Zod Guard
                </span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-white">
                Intent rides straight into Step 1 &amp; Quick Inquiry
              </h3>

              {/* Miniature Packet Flow Animation */}
              <div className="mt-3 rounded-2xl border border-white/15 bg-[#041b1e] p-3">
                <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                  <span className="rounded bg-[#006067] px-2 py-0.5 text-white">
                    cynbit.in link
                  </span>
                  <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                    <span className="cb-packet-dot absolute top-0 left-0 h-2 w-4 rounded-full bg-[#ffddb3]" />
                  </div>
                  <span className="rounded bg-[#ffddb3] px-2 py-0.5 text-[#291800]">
                    Pre-filled Brief
                  </span>
                </div>
                <p className="mt-2 font-mono text-[10.5px] text-[#5eead4]">
                  {activeCtx.param}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-white">
                  {activeCtx.mappedGoal}
                </p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {CONTEXT_EXAMPLES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={ctxIdx === idx}
                    onClick={() => setCtxIdx(idx)}
                    className={`cursor-pointer rounded-lg border px-2 py-1 font-mono text-[10px] font-bold transition ${
                      ctxIdx === idx
                        ? "border-[#ffddb3] bg-[#ffddb3] text-[#291800]"
                        : "border-white/20 bg-white/5 text-[#cbe7e8] hover:border-[#5eead4]"
                    }`}
                  >
                    {item.param}
                  </button>
                ))}
              </div>
            </div>

            <Link
              href={activeCtx.href}
              className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold text-[#ffddb3] hover:underline"
            >
              Launch this preserved state
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </article>

          {/* Tile 2: Adaptive Scoping Branching */}
          <article className="bento-tile cb-spotlight-card flex flex-col justify-between rounded-3xl border border-[#bdc9ca]/30 bg-white p-5 text-[#181c1d] shadow-md">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#006067]">
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  02 Adaptive Scoping
                </span>
                <span className="rounded bg-[#ffddb3]/75 px-2 py-0.5 text-[10px] font-bold text-[#291800]">
                  {activeBranch.prunedCount}
                </span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#181c1d]">
                Branches morph &amp; prune live with goal selection
              </h3>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {ADAPTIVE_BRANCHES.map((branch) => (
                  <button
                    key={branch.id}
                    type="button"
                    aria-pressed={branchId === branch.id}
                    onClick={() => setBranchId(branch.id)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                      branchId === branch.id
                        ? "border-[#006067] bg-[#006067] text-white"
                        : "border-[#bdc9ca]/70 bg-[#f7fafa] text-[#181c1d] hover:border-[#006067]"
                    }`}
                  >
                    {branch.label}
                  </button>
                ))}
              </div>

              <div
                key={activeBranch.id}
                className="cb-step-forward mt-3 rounded-xl border border-[#006067]/15 bg-[#f1f4f4] p-3 text-[11px]"
              >
                <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase text-[#006067]">
                  <span>Rendered Step 2 Prompts</span>
                  <span>{activeBranch.activeCount}</span>
                </div>
                <ul className="space-y-1 font-medium text-[#181c1d]">
                  {activeBranch.shownQuestions.map((q) => (
                    <li key={q} className="flex items-start gap-1.5">
                      <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#006067]" />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[10px] font-semibold text-[#774e00]">
                  {activeBranch.hiddenNote}
                </p>
              </div>
            </div>
          </article>

          {/* Tile 3: Explainable Rule Scoring Bars */}
          <article className="bento-tile cb-spotlight-card flex flex-col justify-between rounded-3xl border border-white/15 bg-[#06282c]/95 p-5 shadow-md">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5eead4]">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  03 Explainable Matching
                </span>
                <span className="rounded bg-[#ffddb3] px-2 py-0.5 text-[10px] font-extrabold text-[#291800]">
                  92 / 100 Rule Fit
                </span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-white">
                Transparent rule factors replace black-box guessing
              </h3>

              <div className="mt-3 space-y-2.5 text-[11px]">
                {SCORE_FACTORS.map((row) => (
                  <div key={row.label} className="space-y-1">
                    <div className="flex items-center justify-between text-[#cbe7e8]">
                      <span>{row.label}</span>
                      <span className="font-mono font-bold text-[#ffddb3]">
                        +{row.pts}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#5eead4] to-[#ffddb3] transition-all duration-500 ease-out"
                        style={{
                          width: scoreAnimated
                            ? `${Math.round((row.pts / row.max) * 100)}%`
                            : "0%",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleReplayScores}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 self-start text-[11px] font-bold text-[#5eead4] hover:underline"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Replay factor weight animation
            </button>
          </article>

          {/* Tile 4: Architecture Projection Interactive Mini Canvas (Wide Card) */}
          <article className="bento-tile cb-spotlight-card rounded-3xl border border-[#5eead4]/35 bg-[#051d20] p-5 text-white shadow-md md:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#5eead4]">
                <Layers className="h-3.5 w-3.5 text-[#ffddb3]" aria-hidden="true" />
                04 Dynamic Architecture Projection
              </span>
              <span className="rounded bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#cbe7e8]">
                Click any node below
              </span>
            </div>
            <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-white sm:text-lg">
              Connected blueprint nodes pulse &amp; adapt to workflow maturity
            </h3>

            <div className="mt-4 grid gap-2 sm:grid-cols-4">
              {BENTO_ARCH_NODES.map((node, idx) => {
                const selected = node.id === miniNodeId;
                return (
                  <div key={node.id} className="relative flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setMiniNodeId(node.id)}
                      className={`w-full cursor-pointer rounded-xl border p-3 text-left transition ${
                        selected
                          ? "border-[#ffddb3] bg-[#ffddb3] text-[#291800] shadow-md"
                          : "border-[#5eead4]/25 bg-[#0b383e]/80 text-white hover:border-[#5eead4]"
                      }`}
                    >
                      <span className="block font-mono text-[10px] font-bold">
                        {node.stage} {node.label}
                      </span>
                      <span className="mt-0.5 block text-[11px] leading-snug opacity-90">
                        {node.detail}
                      </span>
                    </button>
                    {idx < BENTO_ARCH_NODES.length - 1 ? (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 18 12"
                        className="hidden h-3 w-4 shrink-0 sm:block"
                      >
                        <path
                          d="M 1 6 L 16 6"
                          fill="none"
                          stroke="#5eead4"
                          strokeWidth="1.5"
                          className="cb-flow-path"
                        />
                      </svg>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-black/35 px-4 py-2.5 text-xs text-[#cbe7e8]">
              <p>
                <strong className="text-[#ffddb3]">
                  {activeMiniNode.stage} {activeMiniNode.label}:
                </strong>{" "}
                {activeMiniNode.detail} — full Step 4 canvas exposes dependencies,
                zoom/fullscreen controls, and accessible text flow.
              </p>
            </div>
          </article>

          {/* Tile 5: Interactive INR Impact Preview + Tile 6: Report Assembler */}
          <article className="bento-tile cb-spotlight-card flex flex-col justify-between rounded-3xl border border-[#bdc9ca]/30 bg-white p-5 text-[#181c1d] shadow-md">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#006067]">
                  <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                  05 INR Impact &amp; 06 Safe Briefs
                </span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#181c1d]">
                Interactive effort bars &amp; PII-free document assembly
              </h3>

              {/* Mini Animated Impact Bar */}
              <div className="mt-3 rounded-xl border border-[#bdc9ca]/50 bg-[#f7fafa] p-3">
                <div className="flex items-center justify-between gap-1 text-[10px] font-bold">
                  <span className="text-[#3e494a]">
                    Assumed Reduction (Illustrative)
                  </span>
                  <div className="flex gap-1">
                    {([30, 45, 60] as const).map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        aria-pressed={reductionPct === pct}
                        onClick={() => setReductionPct(pct)}
                        className={`cursor-pointer rounded px-1.5 py-0.5 font-mono transition ${
                          reductionPct === pct
                            ? "bg-[#006067] text-white"
                            : "bg-white text-[#181c1d] ring-1 ring-[#bdc9ca]"
                        }`}
                      >
                        {pct}%
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-[#e6e9e9]">
                  <div
                    className="h-full bg-[#3e494a] transition-all duration-300"
                    style={{ width: `${100 - reductionPct}%` }}
                  />
                  <div
                    className="h-full bg-[#006067] transition-all duration-300"
                    style={{ width: `${reductionPct}%` }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[10.5px] font-bold">
                  <span className="text-[#3e494a]">
                    {remainingHrs} hrs left
                  </span>
                  <span className="text-[#006067]">
                    +{recoveredHrs} hrs/mo (~₹{recoveredInr.toLocaleString("en-IN")})
                  </span>
                </div>
              </div>

              {/* Mini Assembling Report Preview */}
              <div className="mt-3 rounded-xl border border-[#bdc9ca]/50 bg-[#f1f4f4] p-3 text-[11px]">
                <div className="mb-2 flex gap-1">
                  {(
                    [
                      { id: "md", label: ".md Brief", Icon: FileDown },
                      { id: "pdf", label: "Print PDF", Icon: FileCheck2 },
                      { id: "json", label: ".json PII-Free", Icon: ShieldCheck },
                    ] as const
                  ).map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={reportTab === id}
                      onClick={() => setReportTab(id)}
                      className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded border px-1.5 py-1 text-[10px] font-bold transition ${
                        reportTab === id
                          ? "border-[#006067] bg-[#006067] text-white"
                          : "border-[#bdc9ca] bg-white text-[#181c1d]"
                      }`}
                    >
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      {label}
                    </button>
                  ))}
                </div>
                <div key={reportTab} className="cb-step-forward space-y-1 text-[#3e494a]">
                  {reportTab === "md" ? (
                    <p>
                      Assembles sanitized sections (Objectives → Reasoning →
                      Architecture → Roadmap). User contact fields omitted.
                    </p>
                  ) : reportTab === "pdf" ? (
                    <p>
                      Switches cleanly to A4 <code>@media print</code> layout
                      without buttons, hero clutter, or navbars.
                    </p>
                  ) : (
                    <p>
                      Exports structured JSON (<code>piiIncluded: false</code>) aligned
                      with strict Zod schema validation.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
