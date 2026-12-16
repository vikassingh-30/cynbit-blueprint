"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Compass,
  Cpu,
  FileDown,
  GitBranch,
  Layers,
  ShieldCheck,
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
    shownQuestions: [
      "Primary workflow bottleneck (PDFs / knowledge / sync)",
      "Current workspace tools (Spreadsheets / CRM / Custom SaaS)",
    ],
    hiddenNote: "Hides property unit, review platform & career fields",
  },
  {
    id: "property",
    label: "Property Ops",
    shownQuestions: [
      "Property management scope (Units / Onboarding / Custom portal)",
    ],
    hiddenNote: "Prunes stale document, voice & cloud fields automatically",
  },
  {
    id: "unsure",
    label: "Not Sure Yet",
    shownQuestions: [
      "Closest operational pain area (Plain business language)",
    ],
    hiddenNote: "Triggers insufficient-information safeguard if still sparse",
  },
] as const;

const BENTO_ARCH_NODES = [
  { id: "n1", label: "01 Intake", detail: "Manual PDFs & spreadsheets" },
  { id: "n2", label: "02 Extract", detail: "Structured LLM parser + schema" },
  { id: "n3", label: "03 Escalation", detail: "Conditional human review queue" },
  { id: "n4", label: "04 Write-Back", detail: "Validated CRM / ERP sync" },
] as const;

export function InteractiveBentoShowcase() {
  const { prefersReducedMotion } = useMotionPreference();
  const [ctxIdx, setCtxIdx] = useState(0);
  const [branchId, setBranchId] = useState<string>("docs");
  const [miniNodeId, setMiniNodeId] = useState<string>("n3");
  const [exportFormat, setExportFormat] = useState<"md" | "json" | "inr">("inr");

  const activeCtx = CONTEXT_EXAMPLES[ctxIdx]!;
  const activeBranch =
    ADAPTIVE_BRANCHES.find((b) => b.id === branchId) ?? ADAPTIVE_BRANCHES[0];
  const activeMiniNode =
    BENTO_ARCH_NODES.find((n) => n.id === miniNodeId) ?? BENTO_ARCH_NODES[0];

  function handleSpotlight(e: React.PointerEvent<HTMLElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--mx",
      `${Math.round(((e.clientX - rect.left) / rect.width) * 100)}%`
    );
    e.currentTarget.style.setProperty(
      "--my",
      `${Math.round(((e.clientY - rect.top) / rect.height) * 100)}%`
    );
  }

  return (
    <section
      id="how-it-works"
      aria-labelledby="bento-showcase-heading"
      className="no-print scroll-mt-20 space-y-5"
    >
      <div id="showcase" className="scroll-mt-20 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#006067]">
            Interactive System Architecture Showcase
          </p>
          <h2
            id="bento-showcase-heading"
            className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-[#181c1d] sm:text-2xl"
          >
            Six core modules engineered for structured scoping
          </h2>
        </div>
        <Link
          href="/evaluation"
          prefetch={false}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#006067] hover:underline"
        >
          Inspect 24-scenario benchmark evidence
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Bento 1: Context-Aware Discovery */}
        <article
          onPointerMove={handleSpotlight}
          className="cb-spotlight-card rounded-3xl border border-[#bdc9ca]/55 bg-white p-5 shadow-xs transition hover:border-[#006067]/50"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#006067]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              01 Context Preservation
            </span>
            <span className="rounded bg-[#e6f2f3] px-2 py-0.5 font-mono text-[10px] font-bold text-[#006067]">
              Zod URL Parser
            </span>
          </div>
          <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#181c1d]">
            Carries intent across services &amp; SaaS links
          </h3>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {CONTEXT_EXAMPLES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={ctxIdx === idx}
                onClick={() => setCtxIdx(idx)}
                className={`cursor-pointer rounded-lg border px-2 py-1 font-mono text-[10px] font-bold transition ${
                  ctxIdx === idx
                    ? "border-[#006067] bg-[#006067] text-white"
                    : "border-[#bdc9ca]/70 bg-[#f7fafa] text-[#181c1d] hover:border-[#006067]"
                }`}
              >
                {item.param}
              </button>
            ))}
          </div>
          <div className="mt-3 rounded-xl bg-[#f1f4f4] p-3 text-xs">
            <p className="font-bold text-[#181c1d]">{activeCtx.kind}</p>
            <p className="mt-0.5 text-[11px] text-[#3e494a]">
              {activeCtx.mappedGoal}
            </p>
            <Link
              href={activeCtx.href}
              className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#006067] hover:underline"
            >
              Launch preset
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </article>

        {/* Bento 2: Adaptive Question Branching */}
        <article
          onPointerMove={handleSpotlight}
          className="cb-spotlight-card rounded-3xl border border-[#bdc9ca]/55 bg-white p-5 shadow-xs transition hover:border-[#006067]/50"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#006067]">
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              02 Adaptive Scoping
            </span>
            <span className="rounded bg-[#ffddb3]/70 px-2 py-0.5 text-[10px] font-bold text-[#291800]">
              Zero Junk Fields
            </span>
          </div>
          <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#181c1d]">
            Prunes irrelevant Step-2 questions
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
            className="cb-step-forward mt-3 rounded-xl bg-[#f1f4f4] p-3 text-[11px]"
          >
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
        </article>

        {/* Bento 3: Explainable Deterministic Scoring */}
        <article
          onPointerMove={handleSpotlight}
          className="cb-spotlight-card rounded-3xl border border-[#bdc9ca]/55 bg-white p-5 shadow-xs transition hover:border-[#006067]/50"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#006067]">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              03 Explainable Matching
            </span>
            <span className="rounded bg-[#e6f2f3] px-2 py-0.5 text-[10px] font-bold text-[#006067]">
              Rule Relevance 92/100
            </span>
          </div>
          <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#181c1d]">
            Audit every recommendation factor
          </h3>
          <ul className="mt-3 space-y-1.5 text-[11px]">
            {[
              { label: "Document processing objective", pts: "+46" },
              { label: "PDFs, invoices & forms bottleneck", pts: "+20" },
              { label: "Manual spreadsheet & email maturity", pts: "+20" },
              { label: "Eliminate manual work priority", pts: "+6" },
            ].map((row) => (
              <li
                key={row.label}
                className="flex items-center justify-between rounded-lg bg-[#f7fafa] px-2.5 py-1.5 text-[#3e494a]"
              >
                <span>{row.label}</span>
                <span className="font-mono font-bold text-[#006067]">
                  {row.pts}
                </span>
              </li>
            ))}
          </ul>
        </article>

        {/* Bento 4 (2-column feature): Live Conceptual Node Inspector */}
        <article
          onPointerMove={handleSpotlight}
          className="cb-spotlight-card rounded-3xl border border-[#006067]/30 bg-[#06282c] p-5 text-white shadow-sm md:col-span-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#ffddb3]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              04 Interactive Architecture Projection &amp; Inspector
            </span>
            <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-teal-100">
              Click a stage below
            </span>
          </div>
          <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-white">
            Nodes adapt conditionally to workflow maturity — never static clipart
          </h3>
          <div className="mt-4 grid gap-2 sm:grid-cols-4">
            {BENTO_ARCH_NODES.map((node) => {
              const selected = node.id === miniNodeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setMiniNodeId(node.id)}
                  className={`cursor-pointer rounded-xl border p-2.5 text-left transition ${
                    selected
                      ? "border-[#ffddb3] bg-[#ffddb3] text-[#291800]"
                      : "border-white/15 bg-white/10 text-white hover:border-[#5eead4]"
                  }`}
                >
                  <span className="block font-mono text-[10px] font-bold">
                    {node.label}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug opacity-90">
                    {node.detail}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 rounded-xl border border-white/10 bg-black/25 px-3.5 py-2 text-xs text-teal-100">
            <strong className="text-[#ffddb3]">{activeMiniNode.label}:</strong>{" "}
            {activeMiniNode.detail} — Step 4 exposes dependencies, user requirements, zoom/fullscreen controls, and accessible text flow.
          </p>
        </article>

        {/* Bento 5: Exports, Estimator & Privacy Guarantees */}
        <article
          onPointerMove={handleSpotlight}
          className="cb-spotlight-card rounded-3xl border border-[#bdc9ca]/55 bg-white p-5 shadow-xs transition hover:border-[#006067]/50"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#006067]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              05 Safe Exports &amp; INR Estimator
            </span>
          </div>
          <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#181c1d]">
            Briefs without PII &amp; transparent units
          </h3>
          <div className="mt-3 flex gap-1.5">
            {(
              [
                { id: "inr", label: "INR Estimator", Icon: Calculator },
                { id: "md", label: ".md / Print", Icon: FileDown },
                { id: "json", label: ".json API", Icon: ShieldCheck },
              ] as const
            ).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={exportFormat === id}
                onClick={() => setExportFormat(id)}
                className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-[10px] font-bold transition ${
                  exportFormat === id
                    ? "border-[#006067] bg-[#006067] text-white"
                    : "border-[#bdc9ca]/70 bg-[#f7fafa] text-[#181c1d]"
                }`}
              >
                <Icon className="h-3 w-3" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          <div className="mt-3 rounded-xl bg-[#f1f4f4] p-3 text-[11px] text-[#3e494a]">
            {exportFormat === "inr" ? (
              <span>
                Default <strong>INR (₹)</strong> capacity modeling (`USD` unit switch without silent FX conversion). Shown only for automation projects.
              </span>
            ) : exportFormat === "md" ? (
              <span>
                Escapes Markdown injection syntax inside user notes and opens crisp A4 `@media print` brief layout with PII excluded.
              </span>
            ) : (
              <span>
                Exports structured JSON (`piiIncluded: false`). Demo inquiry enforces `transmittedToCynbit: false` and `32 KB` body caps.
              </span>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
