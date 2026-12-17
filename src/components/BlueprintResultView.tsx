"use client";

import { useMemo, useState } from "react";
import * as m from "motion/react-m";
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Cpu,
  Download,
  GitBranch,
  Layers,
  Printer,
  RefreshCw,
  Send,
  ShieldAlert,
} from "lucide-react";
import {
  calculateAutomationImpact,
  DEFAULT_IMPACT_ESTIMATOR_INPUTS,
} from "@/lib/blueprint/estimator";
import {
  formatBlueprintJson,
  formatBlueprintMarkdown,
} from "@/lib/blueprint/formatter";
import {
  FADE_UP_ITEM,
  SCALE_REVEAL_ITEM,
  STAGGER_CONTAINER,
} from "@/lib/motion/presets";
import type {
  DemoInquiryReceipt,
  EntryContext,
  ImpactEstimatorInputs,
  RecommendationItem,
  StructuredBlueprint,
} from "@/types/blueprint";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ImpactEstimator } from "./ImpactEstimator";
import { MotionFeatureBoundary } from "./MotionFeatureBoundary";
import { useMotionPreference } from "./MotionProvider";
import { PrintableBlueprintReport } from "./PrintableBlueprintReport";
import { RoadmapTimeline } from "./RoadmapTimeline";

interface BlueprintResultViewProps {
  blueprint: StructuredBlueprint | null;
  isLoading: boolean;
  isStale: boolean;
  errorMessage?: string;
  entryContext?: EntryContext;
  onRetry: () => void;
  onEditStep: (step: 1 | 2 | 3) => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}

function RecommendationCard({
  item,
  highlighted = false,
}: {
  item: RecommendationItem;
  highlighted?: boolean;
}) {
  return (
    <article
      className={`rounded-2xl border p-5 sm:p-6 ${
        highlighted
          ? "border-[#5eead4]/45 bg-[#041b1e] text-white shadow-lg"
          : "border-[#bdc9ca]/55 bg-[#f7fafa] text-[#181c1d]"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center rounded-full bg-[#ffddb3] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#291800]">
            {item.kind === "product" ? "Cynbit SaaS Product" : "Cynbit Service"}{" "}
            • {item.tier}
          </span>
          <h5
            className={`mt-2.5 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold sm:text-xl ${
              highlighted ? "text-white" : "text-[#181c1d]"
            }`}
          >
            {item.name}
          </h5>
          <p
            className={`text-xs font-semibold ${
              highlighted ? "text-[#5eead4]" : "text-[#006067]"
            }`}
          >
            {item.categoryLabel}
          </p>
        </div>

        <div
          className={`rounded-xl px-3.5 py-2 text-right ${
            highlighted
              ? "border border-[#5eead4]/35 bg-[#06282c]"
              : "bg-[#f1f4f4]"
          }`}
        >
          <span
            className={`block text-[10px] font-bold uppercase tracking-wider ${
              highlighted ? "text-[#cbe7e8]" : "text-[#3e494a]"
            }`}
          >
            Rule Relevance
          </span>
          <span
            className={`font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold ${
              highlighted ? "text-[#ffddb3]" : "text-[#181c1d]"
            }`}
          >
            {item.score}/100
          </span>
        </div>
      </div>

      <p
        className={`mt-3 text-sm leading-relaxed ${
          highlighted ? "text-[#cbe7e8]" : "text-[#3e494a]"
        }`}
      >
        {item.reasoning}
      </p>

      <div className="mt-4">
        <p
          className={`text-xs font-bold uppercase tracking-wider ${
            highlighted ? "text-[#ffddb3]" : "text-[#181c1d]"
          }`}
        >
          Matched factors
        </p>
        <ul
          className={`mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed ${
            highlighted ? "text-[#cbe7e8]" : "text-[#3e494a]"
          }`}
        >
          {item.matchedFactors.map((factor) => (
            <li key={factor}>{factor}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function BlueprintResultView({
  blueprint,
  isLoading,
  isStale,
  errorMessage,
  entryContext,
  onRetry,
  onEditStep,
  headingRef,
}: BlueprintResultViewProps) {
  const { prefersReducedMotion } = useMotionPreference();
  const [copied, setCopied] = useState(false);
  const [estimatorInputs, setEstimatorInputs] = useState<ImpactEstimatorInputs>(
    DEFAULT_IMPACT_ESTIMATOR_INPUTS
  );
  const [demoName, setDemoName] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoCompany, setDemoCompany] = useState("");
  const [demoNote, setDemoNote] = useState("");
  const [demoSubmitting, setDemoSubmitting] = useState(false);
  const [demoError, setDemoError] = useState<string | undefined>();
  const [demoFieldErrors, setDemoFieldErrors] = useState<
    Record<string, string[]>
  >({});
  const [demoReceipt, setDemoReceipt] = useState<DemoInquiryReceipt | null>(
    null
  );

  const impactResult = useMemo(
    () => calculateAutomationImpact(estimatorInputs),
    [estimatorInputs]
  );

  const canExport = Boolean(blueprint && !isLoading && !isStale);

  function triggerDownload(content: string, filename: string, mimeType: string) {
    if (!canExport) return;
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  function handleDownloadMarkdown() {
    if (!blueprint || !canExport) return;
    const dateSlug = blueprint.generatedAtIso.slice(0, 10);
    triggerDownload(
      formatBlueprintMarkdown(
        blueprint,
        blueprint.impactEstimatorRelevant ? impactResult : null
      ),
      `cynbit-blueprint-brief-${dateSlug}.md`,
      "text/markdown;charset=utf-8"
    );
  }

  function handleDownloadJson() {
    if (!blueprint || !canExport) return;
    const dateSlug = blueprint.generatedAtIso.slice(0, 10);
    triggerDownload(
      formatBlueprintJson(
        blueprint,
        blueprint.impactEstimatorRelevant ? impactResult : null
      ),
      `cynbit-blueprint-brief-${dateSlug}.json`,
      "application/json;charset=utf-8"
    );
  }

  async function handleCopyMarkdown() {
    if (!blueprint || !canExport) return;
    try {
      await navigator.clipboard.writeText(
        formatBlueprintMarkdown(
          blueprint,
          blueprint.impactEstimatorRelevant ? impactResult : null
        )
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  function handlePrintReport() {
    if (!canExport) return;
    window.print();
  }

  async function handleGuidedDemoSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!blueprint || isStale) return;

    setDemoSubmitting(true);
    setDemoError(undefined);
    setDemoFieldErrors({});

    const selectedOfferings: string[] = [];
    if (blueprint.primaryRecommendation) {
      selectedOfferings.push(blueprint.primaryRecommendation.name);
    }
    for (const item of blueprint.complementaryRecommendations) {
      selectedOfferings.push(item.name);
    }

    try {
      const response = await fetch("/api/blueprint/demo-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "guided-discovery",
          fullName: demoName,
          email: demoEmail,
          company: demoCompany || undefined,
          message: demoNote || undefined,
          entryContext,
          selectedRecommendations: selectedOfferings.slice(0, 8),
          blueprintSummary: blueprint.businessObjectiveSummary.slice(0, 750),
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setDemoError(
          payload.error || "Please review the demo form validation errors."
        );
        setDemoFieldErrors(payload.fieldErrors ?? {});
        return;
      }

      setDemoReceipt(payload.receipt);
    } catch {
      setDemoError(
        "Unable to reach the local demonstration endpoint. Please retry."
      );
    } finally {
      setDemoSubmitting(false);
    }
  }

  return (
    <MotionFeatureBoundary>
      <div className="no-print space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#774e00]">
              Step 4 of 4 — Personalized Blueprint
            </p>
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-[#181c1d] focus:outline-none sm:text-2xl"
            >
              Your structured project brief &amp; recommendations
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onEditStep(1)}
              className="inline-flex min-h-[38px] cursor-pointer items-center rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-1.5 text-xs font-bold text-[#181c1d] transition hover:border-[#006067] hover:text-[#006067]"
            >
              Edit Objectives
            </button>
            <button
              type="button"
              onClick={() => onEditStep(2)}
              className="inline-flex min-h-[38px] cursor-pointer items-center rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-1.5 text-xs font-bold text-[#181c1d] transition hover:border-[#006067] hover:text-[#006067]"
            >
              Edit Adaptive Scope
            </button>
            <button
              type="button"
              onClick={() => onEditStep(3)}
              className="inline-flex min-h-[38px] cursor-pointer items-center rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-1.5 text-xs font-bold text-[#181c1d] transition hover:border-[#006067] hover:text-[#006067]"
            >
              Edit Constraints
            </button>
          </div>
        </div>

        {isLoading ? (
          <div
            role="status"
            aria-live="polite"
            className="cb-arch-chamber rounded-2xl border border-[#006067]/35 p-6 text-white sm:p-8"
          >
            <div className="flex flex-col items-center text-center">
              <RefreshCw
                className="h-7 w-7 animate-spin text-[#ffddb3]"
                aria-hidden="true"
              />
              <p className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-white">
                Evaluating structured requirements...
              </p>
              <p className="mt-1 max-w-lg text-xs text-teal-100">
                Running deterministic Cynbit catalog rules, architecture
                projection, and roadmap builder on the server.
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                {
                  Icon: Cpu,
                  title: "Scoring Catalog Fits",
                  detail: "12 Cynbit services & 3 SaaS offerings",
                },
                {
                  Icon: GitBranch,
                  title: "Projecting Architecture",
                  detail: "Conditional workflow & escalation nodes",
                },
                {
                  Icon: Layers,
                  title: "Assembling Brief",
                  detail: "Planning roadmap, open questions & exports",
                },
              ].map(({ Icon, title, detail }) => (
                <div
                  key={title}
                  className="rounded-xl border border-white/15 bg-[#0b393e]/95 p-3.5 text-left"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#ffddb3]">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{title}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-teal-100">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {!isLoading && errorMessage ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-5"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
              <div className="space-y-3">
                <p className="text-sm font-bold text-red-900">{errorMessage}</p>
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full bg-red-700 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-800"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Retry Blueprint Generation
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {!isLoading && isStale ? (
          <div
            role="alert"
            className="rounded-2xl border border-[#774e00]/30 bg-[#ffddb3]/55 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#774e00]" />
                <div>
                  <p className="text-sm font-bold text-[#291800]">
                    Your inputs changed — this previous blueprint is now outdated.
                  </p>
                  <p className="mt-0.5 text-xs text-[#291800]/85">
                    Exports, printing, and display are paused until you
                    regenerate with your latest selections.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#006067] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#007b83]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Regenerate Blueprint
              </button>
            </div>
          </div>
        ) : null}

        {!isLoading && !isStale && blueprint ? (
          <m.div
            key={blueprint.generatedAtIso}
            variants={STAGGER_CONTAINER}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            className="space-y-6"
          >
            {/* Export & Print Toolbar */}
            <m.div
              variants={FADE_UP_ITEM}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#bdc9ca]/55 bg-[#f1f4f4] p-4"
            >
              <div className="space-y-0.5">
                <span className="inline-flex items-center rounded bg-[#006067] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  {blueprint.status === "insufficient-information"
                    ? "Needs Discovery Context"
                    : `${blueprint.clarityAssessment} clarity`}
                </span>
                <p className="text-xs text-[#3e494a]">
                  Exports &amp; print views exclude personal contact details by
                  default.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handlePrintReport}
                  disabled={!canExport}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#006067] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#007b83] disabled:opacity-50"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={handleDownloadMarkdown}
                  disabled={!canExport}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#006067] bg-white px-3.5 py-2 text-xs font-bold text-[#006067] transition hover:bg-[#006067]/5 disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download .md
                </button>
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  disabled={!canExport}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#006067] bg-white px-3.5 py-2 text-xs font-bold text-[#006067] transition hover:bg-[#006067]/5 disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download .json
                </button>
                <button
                  type="button"
                  onClick={handleCopyMarkdown}
                  disabled={!canExport}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2 text-xs font-bold text-[#181c1d] transition hover:border-[#006067] disabled:opacity-50"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  {copied ? "Copied Brief!" : "Copy Brief"}
                </button>
              </div>
            </m.div>

            {/* Quick Section Navigation Strip */}
            <nav
              aria-label="Blueprint result sections"
              className="flex flex-wrap gap-1.5 text-[11px] font-bold"
            >
              {[
                { href: "#result-recommendations", label: "Solution Match" },
                { href: "#result-architecture", label: "Architecture Canvas" },
                { href: "#result-roadmap", label: "Roadmap" },
                ...(blueprint.impactEstimatorRelevant
                  ? [{ href: "#result-estimator", label: "Impact Estimator" }]
                  : []),
                { href: "#result-scope", label: "Scope & Next Steps" },
              ].map((anchor) => (
                <a
                  key={anchor.href}
                  href={anchor.href}
                  className="rounded-lg border border-[#bdc9ca]/60 bg-white px-3 py-1.5 text-[#3e494a] transition hover:border-[#006067] hover:text-[#006067]"
                >
                  {anchor.label}
                </a>
              ))}
            </nav>

            {/* Objective Summary */}
            <m.div
              id="result-recommendations"
              variants={SCALE_REVEAL_ITEM}
              className="scroll-mt-24 rounded-2xl border border-[#bdc9ca]/50 bg-[#f7fafa] p-5"
            >
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#774e00]">
                Captured Business Objective
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#181c1d]">
                {blueprint.businessObjectiveSummary}
              </p>
            </m.div>

            {/* Recommendations */}
            {blueprint.status === "insufficient-information" ? (
              <div className="rounded-2xl border border-[#774e00]/30 bg-[#ffddb3]/40 p-5">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#774e00]" />
                  <div className="space-y-2">
                    <h4 className="font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#291800]">
                      Not enough operational signal for a specific service match
                    </h4>
                    <p className="text-sm text-[#291800]/90">
                      Rather than guessing an arbitrary service, this engine
                      recommends clarifying the discovery questions below or
                      selecting one concrete bottleneck in Step 1 or Step 2.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-[#181c1d]">
                    Recommended Services &amp; Products
                  </h4>
                  <p className="text-[11px] text-[#3e494a]">
                    {blueprint.scoreExplanationNote}
                  </p>
                </div>

                {blueprint.primaryRecommendation ? (
                  <RecommendationCard
                    item={blueprint.primaryRecommendation}
                    highlighted
                  />
                ) : null}

                {blueprint.complementaryRecommendations.length > 0 ? (
                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#3e494a]">
                      Complementary Offerings
                    </p>
                    <div className="grid gap-4 md:grid-cols-2">
                      {blueprint.complementaryRecommendations.map((item) => (
                        <RecommendationCard key={item.id} item={item} />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            )}

            {/* Dynamic Conceptual Solution Architecture */}
            <ArchitectureDiagram
              key={`${blueprint.generatedAtIso}-${blueprint.architecture.linearFlowSummary}`}
              architecture={blueprint.architecture}
            />

            {/* Personalized Implementation Roadmap */}
            <RoadmapTimeline roadmap={blueprint.roadmap} />

            {/* Conditional Automation Impact Estimator */}
            {blueprint.impactEstimatorRelevant ? (
              <ImpactEstimator
                inputs={estimatorInputs}
                result={impactResult}
                onChangeInputs={setEstimatorInputs}
              />
            ) : null}

            {/* Suggested Scope & Captured Inputs */}
            <div
              id="result-scope"
              className="scroll-mt-24 grid gap-5 lg:grid-cols-2"
            >
              <div className="rounded-2xl border border-[#bdc9ca]/50 bg-white p-5">
                <h4 className="font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#181c1d]">
                  Suggested Project Scope
                </h4>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[#3e494a]">
                  {blueprint.suggestedScope.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-4 text-xs font-semibold text-[#006067]">
                  Suggested Cynbit Delivery Alignment:{" "}
                  <span className="font-normal text-[#3e494a]">
                    {blueprint.suggestedDeliveryPhases.join(" → ")}
                  </span>
                </p>
              </div>

              <div className="rounded-2xl border border-[#bdc9ca]/50 bg-white p-5">
                <h4 className="font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#181c1d]">
                  Captured Requirements &amp; Constraints
                </h4>
                <dl className="mt-3 space-y-2 text-xs">
                  {blueprint.capturedRequirements.map((req) => (
                    <div
                      key={req.label}
                      className="flex flex-col gap-0.5 border-b border-[#bdc9ca]/30 pb-1.5 sm:flex-row sm:justify-between sm:gap-3"
                    >
                      <dt className="font-bold text-[#181c1d]">{req.label}</dt>
                      <dd className="text-[#3e494a] sm:text-right">
                        {req.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Assumptions & Open Questions */}
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-2xl bg-[#f1f4f4] p-5">
                <h4 className="font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold text-[#181c1d]">
                  Assumptions &amp; Advisory Guardrails
                </h4>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[#3e494a]">
                  {blueprint.assumptionsAndUnknowns.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                  <li>{blueprint.prototypeDisclaimer}</li>
                </ul>
              </div>

              <div className="rounded-2xl bg-[#f1f4f4] p-5">
                <h4 className="font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold text-[#181c1d]">
                  Unanswered Questions &amp; Recommended Next Steps
                </h4>
                {blueprint.openQuestions.length > 0 ? (
                  <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[#3e494a]">
                    {blueprint.openQuestions.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ul>
                ) : null}
                <ul className="mt-3 list-disc space-y-1 pl-5 text-xs font-medium text-[#006067]">
                  {blueprint.recommendedNextSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Optional Safe Demo Inquiry Preview */}
            <div className="rounded-2xl border border-[#006067]/25 bg-white p-5 sm:p-6">
              <div>
                <span className="inline-flex items-center rounded bg-[#ffddb3] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#291800]">
                  Simulated Demo Only — Not Sent to Cynbit
                </span>
                <h4 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#181c1d]">
                  Optional: Preview Guided Inquiry Submission
                </h4>
                <p className="mt-0.5 text-xs text-[#3e494a]">
                  Use fictional contact details to test stateless server-side
                  Zod validation. Requests process temporarily in memory without
                  database storage or transmission to Cynbit.
                </p>
              </div>

              <form
                onSubmit={handleGuidedDemoSubmit}
                noValidate
                className="mt-4 space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="guided-demo-name"
                      className="block text-xs font-bold text-[#181c1d]"
                    >
                      Full Name (fictional encouraged) *
                    </label>
                    <input
                      id="guided-demo-name"
                      type="text"
                      required
                      value={demoName}
                      onChange={(e) => setDemoName(e.target.value)}
                      placeholder="e.g. Alex Rivera (Demo)"
                      aria-invalid={Boolean(demoFieldErrors.fullName?.length)}
                      aria-describedby={
                        demoFieldErrors.fullName?.[0]
                          ? "guided-demo-name-error"
                          : undefined
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-[#f7fafa] px-3.5 py-2 text-sm text-[#181c1d]"
                    />
                    {demoFieldErrors.fullName?.[0] ? (
                      <p
                        id="guided-demo-name-error"
                        role="alert"
                        className="mt-1 text-xs text-red-700"
                      >
                        {demoFieldErrors.fullName[0]}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="guided-demo-email"
                      className="block text-xs font-bold text-[#181c1d]"
                    >
                      Demo Email Address *
                    </label>
                    <input
                      id="guided-demo-email"
                      type="email"
                      required
                      value={demoEmail}
                      onChange={(e) => setDemoEmail(e.target.value)}
                      placeholder="alex.demo@example.com"
                      aria-invalid={Boolean(demoFieldErrors.email?.length)}
                      aria-describedby={
                        demoFieldErrors.email?.[0]
                          ? "guided-demo-email-error"
                          : undefined
                      }
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-[#f7fafa] px-3.5 py-2 text-sm text-[#181c1d]"
                    />
                    {demoFieldErrors.email?.[0] ? (
                      <p
                        id="guided-demo-email-error"
                        role="alert"
                        className="mt-1 text-xs text-red-700"
                      >
                        {demoFieldErrors.email[0]}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="guided-demo-company"
                      className="block text-xs font-bold text-[#181c1d]"
                    >
                      Organization (Optional)
                    </label>
                    <input
                      id="guided-demo-company"
                      type="text"
                      value={demoCompany}
                      onChange={(e) => setDemoCompany(e.target.value)}
                      placeholder="Sample Org Ltd"
                      className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-[#f7fafa] px-3.5 py-2 text-sm text-[#181c1d]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="guided-demo-note"
                    className="block text-xs font-bold text-[#181c1d]"
                  >
                    Optional Note to Attach
                  </label>
                  <input
                    id="guided-demo-note"
                    type="text"
                    value={demoNote}
                    onChange={(e) => setDemoNote(e.target.value)}
                    placeholder="Optional handoff note for the simulated inquiry preview"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-[#f7fafa] px-3.5 py-2 text-sm text-[#181c1d]"
                  />
                </div>

                {demoError ? (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-800"
                  >
                    {demoError}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={demoSubmitting}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#006067] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#007b83] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  {demoSubmitting
                    ? "Simulating..."
                    : "Preview Simulated Demo Submission"}
                </button>
              </form>

              {demoReceipt ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-4 rounded-2xl border border-[#006067]/30 bg-[#006067]/5 p-4 text-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#006067]" />
                    <div className="space-y-1">
                      <p className="font-bold text-[#181c1d]">
                        Demo Receipt {demoReceipt.referenceId}{" "}
                        (transmittedToCynbit:{" "}
                        {String(demoReceipt.transmittedToCynbit)},
                        storedInDatabase: {String(demoReceipt.storedInDatabase)}
                        )
                      </p>
                      <p className="text-[#3e494a]">{demoReceipt.notice}</p>
                      <p className="text-[#181c1d]">
                        Attached offerings:{" "}
                        {demoReceipt.payloadSummary.selectedOfferings.length > 0
                          ? demoReceipt.payloadSummary.selectedOfferings.join(
                              ", "
                            )
                          : "Exploratory brief"}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </m.div>
        ) : null}
      </div>

      {/* Print-only clean report (omitted from screen, shown in @media print) */}
      <PrintableBlueprintReport
        blueprint={blueprint}
        isStale={isStale}
        impactEstimate={
          blueprint?.impactEstimatorRelevant ? impactResult : null
        }
      />
    </MotionFeatureBoundary>
  );
}
