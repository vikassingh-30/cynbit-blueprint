"use client";

import { CheckCircle2, ChevronDown, HelpCircle, MinusCircle } from "lucide-react";
import type {
  EntryContext,
  RequirementCompletenessSummary,
} from "@/types/blueprint";

interface LiveSummaryPanelProps {
  summary: RequirementCompletenessSummary;
  entryContext?: EntryContext;
  currentStep: 1 | 2 | 3 | 4;
  isStale: boolean;
  onEditStep: (step: 1 | 2 | 3) => void;
}

function StatusBadge({ status }: { status: "answered" | "unknown" | "unanswered" }) {
  if (status === "answered") {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-[#006067]/12 px-1.5 py-0.5 text-[10px] font-bold text-[#006067]">
        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
        Answered
      </span>
    );
  }
  if (status === "unknown") {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-[#ffddb3]/75 px-1.5 py-0.5 text-[10px] font-bold text-[#291800]">
        <HelpCircle className="h-3 w-3" aria-hidden="true" />
        Marked Unknown
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded bg-[#e6e9e9] px-1.5 py-0.5 text-[10px] font-bold text-[#3e494a]">
      <MinusCircle className="h-3 w-3" aria-hidden="true" />
      Unanswered
    </span>
  );
}

function SummaryContent({
  summary,
  entryContext,
  currentStep,
  isStale,
  onEditStep,
}: LiveSummaryPanelProps) {
  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#181c1d]">
            Requirement Completeness
          </span>
          <span className="font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold text-[#006067]">
            {summary.completenessPercent}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={summary.completenessPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Requirement completeness percentage"
          className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#e6e9e9]"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#006067] via-[#0d9488] to-[#b45309] transition-all duration-300 ease-out"
            style={{ width: `${summary.completenessPercent}%` }}
          />
        </div>
        <p className="mt-1.5 text-[11px] font-medium text-[#3e494a]">
          {summary.answeredCount} answered • {summary.explicitlyUnknownCount}{" "}
          unknown • {summary.unansweredCount} unanswered
        </p>
        <p className="mt-1 text-[10px] leading-snug text-[#3e494a]">
          {summary.disclaimer}
        </p>
      </div>

      {isStale ? (
        <div
          role="status"
          className="rounded-xl border border-[#774e00]/30 bg-[#ffddb3]/55 px-3 py-2 text-[11px] font-semibold text-[#291800]"
        >
          Inputs modified — regenerate at Step 4 to refresh your blueprint.
        </div>
      ) : null}

      {entryContext ? (
        <div className="rounded-xl border border-[#006067]/25 bg-[#e6f2f3]/60 px-3 py-2 text-xs">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#006067]">
            Originating Context
          </span>
          <span className="font-bold text-[#181c1d]">
            {entryContext.label}
          </span>{" "}
          <span className="text-[#3e494a]">({entryContext.kind})</span>
          <details className="mt-1.5 text-[10.5px] text-[#3e494a]">
            <summary className="cursor-pointer font-semibold text-[#006067] hover:underline">
              Inspect technical ID
            </summary>
            <p className="mt-1 font-mono">
              {entryContext.kind}:{entryContext.id}
            </p>
          </details>
        </div>
      ) : null}

      <ul className="space-y-2.5 divide-y divide-[#bdc9ca]/30 text-xs">
        {summary.items.map((item) => (
          <li key={item.id} className="pt-2.5 first:pt-0">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#181c1d]">{item.label}</span>
              <div className="flex items-center gap-2">
                <StatusBadge status={item.status} />
                {currentStep !== item.editStep ? (
                  <button
                    type="button"
                    onClick={() => onEditStep(item.editStep)}
                    className="cursor-pointer text-[11px] font-bold text-[#006067] underline hover:text-[#007b83]"
                  >
                    Edit<span className="sr-only"> {item.label}</span>
                  </button>
                ) : null}
              </div>
            </div>
            <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#3e494a]">
              {item.value}
            </p>
          </li>
        ))}
      </ul>

      {summary.missingOrUnknownHighlights.length > 0 ? (
        <div className="rounded-xl bg-[#f1f4f4] p-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#774e00]">
            Open or Unknown Items ({summary.missingOrUnknownHighlights.length})
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[11px] text-[#3e494a]">
            {summary.missingOrUnknownHighlights.slice(0, 4).map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function LiveSummaryPanel(props: LiveSummaryPanelProps) {
  return (
    <>
      {/* Mobile / Tablet Expandable Live Summary */}
      <details className="overflow-hidden rounded-2xl border border-[#006067]/25 bg-[#f7fafa] shadow-2xs lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 bg-[#06282c] px-4 py-3 text-xs font-bold text-white">
          <span>
            Live Blueprint Summary ({props.summary.completenessPercent}%
            complete • {props.summary.answeredCount}/
            {props.summary.totalRelevantCount} answered)
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-[#ffddb3]" aria-hidden="true" />
        </summary>
        <div className="p-4">
          <SummaryContent {...props} />
        </div>
      </details>

      {/* Desktop Sticky Side Summary with Architectural Dark Header */}
      <aside
        aria-label="Live Blueprint summary"
        className="hidden overflow-hidden rounded-2xl border border-[#006067]/25 bg-white shadow-sm lg:sticky lg:top-20 lg:block"
      >
        <div className="flex items-center justify-between bg-[#06282c] px-5 py-3.5 text-white">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#ffddb3]">
              Live Capture
            </p>
            <h4 className="font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold text-white">
              Blueprint Summary
            </h4>
          </div>
          <span className="rounded-full bg-[#ffddb3] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#291800]">
            {props.summary.completenessLabel}
          </span>
        </div>
        <div className="p-5">
          <SummaryContent {...props} />
        </div>
      </aside>
    </>
  );
}
