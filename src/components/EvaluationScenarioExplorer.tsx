"use client";

import { useState } from "react";
import * as m from "motion/react-m";
import { CheckCircle2, Filter, XCircle } from "lucide-react";
import type { ScenarioEvaluationRow } from "@/lib/evaluation/runner";
import { TRANSITION_FAST, TRANSITION_SMOOTH } from "@/lib/motion/presets";
import { MotionFeatureBoundary } from "./MotionFeatureBoundary";
import { useMotionPreference } from "./MotionProvider";

type ScenarioFilter =
  | "all"
  | "ready"
  | "insufficient"
  | "product"
  | "ai-service"
  | "software-cloud"
  | "growth"
  | "ambiguous";

const FILTER_OPTIONS: readonly { id: ScenarioFilter; label: string }[] = [
  { id: "all", label: "All Scenarios (24)" },
  { id: "ready", label: "Ready Status (22)" },
  { id: "insufficient", label: "Insufficient Guard (2)" },
  { id: "product", label: "SaaS Products" },
  { id: "ai-service", label: "AI Automation" },
  { id: "software-cloud", label: "Custom IT & Cloud" },
  { id: "growth", label: "Growth Marketing" },
  { id: "ambiguous", label: "Ambiguous / Context" },
];

function matchesFilter(
  row: ScenarioEvaluationRow,
  filter: ScenarioFilter
): boolean {
  if (filter === "all") return true;
  if (filter === "ready") return row.expectedStatus === "ready";
  if (filter === "insufficient") {
    return row.expectedStatus === "insufficient-information";
  }
  return row.category === filter;
}

export function EvaluationScenarioExplorer({
  rows,
  averageCompletenessPercent,
  baselineFormCompletenessPercent,
}: {
  rows: ScenarioEvaluationRow[];
  averageCompletenessPercent: number;
  baselineFormCompletenessPercent: number;
}) {
  const { prefersReducedMotion } = useMotionPreference();
  const [filter, setFilter] = useState<ScenarioFilter>("all");

  const filtered = rows.filter((row) => matchesFilter(row, filter));

  return (
    <MotionFeatureBoundary>
      <div className="space-y-6">
      {/* Structured Completeness Comparison Bar */}
      <div className="rounded-2xl border border-[#bdc9ca]/55 bg-[#f7fafa] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#006067]">
              7-Dimension Structured Scoping Coverage
            </p>
            <p className="mt-0.5 text-xs text-[#3e494a]">
              Compares explicit structured field capture — noting that generic{" "}
              <code>/contact</code> free-text messages may capture qualitative
              context when a buyer volunteers it unprompted.
            </p>
          </div>
          <span className="rounded-md bg-[#ffddb3] px-2.5 py-1 font-mono text-xs font-extrabold text-[#291800]">
            {averageCompletenessPercent}% vs {baselineFormCompletenessPercent}%
          </span>
        </div>

        <div className="mt-4 space-y-3 text-xs">
          <div>
            <div className="flex justify-between font-bold text-[#181c1d]">
              <span>Cynbit Blueprint Average (24 Scenarios)</span>
              <span className="text-[#006067]">
                {averageCompletenessPercent}%
              </span>
            </div>
            <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-[#e6e9e9]">
              <m.div
                className="h-full rounded-full bg-[#006067]"
                initial={prefersReducedMotion ? false : { width: 0 }}
                animate={{ width: `${averageCompletenessPercent}%` }}
                transition={
                  prefersReducedMotion ? { duration: 0 } : TRANSITION_SMOOTH
                }
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-semibold text-[#3e494a]">
              <span>Generic /contact Form Structured Fields (1/7 optional industry)</span>
              <span className="text-[#774e00]">
                {baselineFormCompletenessPercent}%
              </span>
            </div>
            <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-[#e6e9e9]">
              <m.div
                className="h-full rounded-full bg-[#774e00]"
                initial={prefersReducedMotion ? false : { width: 0 }}
                animate={{ width: `${baselineFormCompletenessPercent}%` }}
                transition={
                  prefersReducedMotion ? { duration: 0 } : TRANSITION_SMOOTH
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter evaluation scenarios"
          className="flex flex-wrap items-center gap-1.5"
        >
          <span className="mr-1 inline-flex items-center gap-1 text-xs font-bold text-[#3e494a]">
            <Filter className="h-3.5 w-3.5 text-[#006067]" aria-hidden="true" />
            Filter:
          </span>
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(opt.id)}
                className={`relative min-h-[34px] cursor-pointer rounded-full border px-3 py-1 text-xs font-bold transition ${
                  active
                    ? "border-[#006067] bg-[#006067] text-white"
                    : "border-[#bdc9ca]/70 bg-[#f7fafa] text-[#3e494a] hover:border-[#006067] hover:text-[#181c1d]"
                }`}
              >
                {active ? (
                  <m.span
                    layoutId="eval-filter-pill"
                    transition={TRANSITION_FAST}
                    className="sr-only"
                  />
                ) : null}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-xs font-semibold text-[#3e494a]">
          Showing <strong className="text-[#181c1d]">{filtered.length}</strong>{" "}
          of {rows.length} locked scenarios
        </span>
      </div>

      {/* Transparent Scenario Table */}
      <div
        tabIndex={0}
        role="region"
        aria-label="24-scenario recommendation evaluation table"
        className="overflow-x-auto rounded-lg"
      >
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#bdc9ca] text-[#181c1d]">
              <th className="py-2.5 pr-3 font-bold">Scenario</th>
              <th className="py-2.5 pr-3 font-bold">Expected Top-1</th>
              <th className="py-2.5 pr-3 font-bold">Actual Top-1</th>
              <th className="py-2.5 pr-3 font-bold">Actual Top-3</th>
              <th className="py-2.5 pr-3 font-bold">Completeness</th>
              <th className="py-2.5 pr-3 font-bold">Top-1</th>
              <th className="py-2.5 font-bold">Top-3</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#bdc9ca]/35">
            {filtered.map((row) => (
              <tr key={row.id} className="hover:bg-[#f7fafa]">
                <td className="py-2.5 pr-3 font-semibold text-[#181c1d]">
                  {row.title}
                  <span className="ml-1.5 rounded bg-[#f1f4f4] px-1.5 py-0.5 text-[10px] font-medium text-[#3e494a]">
                    {row.category}
                  </span>
                </td>
                <td className="py-2.5 pr-3 text-[#3e494a]">
                  {row.expectedStatus === "insufficient-information"
                    ? "insufficient-info"
                    : row.expectedTop1Ids.join(" | ")}
                </td>
                <td className="py-2.5 pr-3 font-semibold text-[#006067]">
                  {row.actualStatus === "insufficient-information"
                    ? "insufficient-info"
                    : (row.actualTop1Id ?? "none")}
                </td>
                <td className="py-2.5 pr-3 text-[#3e494a]">
                  {row.actualTop3Ids.length > 0
                    ? row.actualTop3Ids.join(", ")
                    : "n/a"}
                </td>
                <td className="py-2.5 pr-3 font-mono font-semibold text-[#181c1d]">
                  {row.completenessPercent}%
                </td>
                <td className="py-2.5 pr-3">
                  {row.top1Matched ? (
                    <span className="inline-flex items-center gap-1 font-bold text-[#006067]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Pass
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-bold text-[#774e00]">
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Miss
                    </span>
                  )}
                </td>
                <td className="py-2.5">
                  {row.top3Matched ? (
                    <span className="inline-flex items-center gap-1 font-bold text-[#006067]">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Pass
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-bold text-[#774e00]">
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Miss
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </MotionFeatureBoundary>
  );
}
