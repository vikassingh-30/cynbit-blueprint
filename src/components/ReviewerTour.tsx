"use client";

import { useEffect } from "react";
import Link from "next/link";
import * as m from "motion/react-m";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  PlayCircle,
  X,
} from "lucide-react";
import { CINEMATIC_EASE } from "@/lib/motion/presets";
import { MotionFeatureBoundary } from "./MotionFeatureBoundary";
import { useMotionPreference } from "./MotionProvider";

export interface ReviewerTourStep {
  id: string;
  number: number;
  title: string;
  description: string;
  highlightNote: string;
}

export const REVIEWER_TOUR_STEPS: readonly ReviewerTourStep[] = [
  {
    id: "context",
    number: 1,
    title: "Context-Aware Entry Carryover",
    description:
      "Simulates arriving from Cynbit's Services page with ?service=llm-automation preserved instead of landing on a blank form.",
    highlightNote: "Service preference pre-filled cleanly without overriding future answers.",
  },
  {
    id: "step1",
    number: 2,
    title: "Business Objectives & Live Summary",
    description:
      "Selects plain-language goals (Eliminate manual document entry), Fintech domain, and spreadsheet maturity while watching Live Summary update completeness.",
    highlightNote: "Notice Answered vs. Marked Unknown vs. Unanswered breakdown on the right.",
  },
  {
    id: "step2",
    number: 3,
    title: "Adaptive Question Filtering",
    description:
      "Step 2 reveals only PDF/document & workspace questions — hiding irrelevant property, review, and career-platform branches.",
    highlightNote: "Changing Step 1 goals automatically prunes incompatible Step 2 signals.",
  },
  {
    id: "step3",
    number: 4,
    title: "Operational Constraints & Real API Call",
    description:
      "Configures team scale, timeline, priority, and existing tool notes before submitting directly to POST /api/blueprint/recommend.",
    highlightNote: "Click Next to invoke the live backend rule engine (zero mock data).",
  },
  {
    id: "step4-rec",
    number: 5,
    title: "Explainable Rule Recommendations",
    description:
      "Inspects the backend-generated LLM Automation recommendation paired with exact weighted matched factors.",
    highlightNote: "Every score is deterministic and inspectable with zero external LLM calls.",
  },
  {
    id: "step4-arch",
    number: 6,
    title: "Dynamic Architecture Canvas & Inspector",
    description:
      "Focuses the conditional 'Human Review & Exception Queue' node added automatically because of spreadsheet starting maturity.",
    highlightNote: "Supports zoom, dependency highlighting, fullscreen view, and text flow.",
  },
  {
    id: "step4-roadmap-est",
    number: 7,
    title: "Implementation Roadmap, INR Estimator & Exports",
    description:
      "Reviews the 5-stage planning sequence, INR (₹) automation capacity model (strictly assumption-based), and PII-free .md / .json / PDF exports.",
    highlightNote: "Personal contact details are excluded from exports and print views.",
  },
  {
    id: "evaluation",
    number: 8,
    title: "24-Scenario Benchmark & Before/After Evidence",
    description:
      "Ready to review our 24-scenario synthetic evaluation (22/22 Top-1/Top-3 on ready scenarios, 24/24 status checks) and side-by-side comparison.",
    highlightNote: "Visit /evaluation anytime or exit to explore Cynbit Blueprint freely.",
  },
] as const;

interface ReviewerTourProps {
  isOpen: boolean;
  stepIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onClose: () => void;
}

export function ReviewerTour({
  isOpen,
  stepIndex,
  onNext,
  onPrev,
  onClose,
}: ReviewerTourProps) {
  const { prefersReducedMotion } = useMotionPreference();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (document.querySelector('[aria-modal="true"]')) return;
      onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const current = REVIEWER_TOUR_STEPS[stepIndex] ?? REVIEWER_TOUR_STEPS[0]!;
  const total = REVIEWER_TOUR_STEPS.length;
  const progressPercent = Math.round(((stepIndex + 1) / total) * 100);

  return (
    <MotionFeatureBoundary>
      <m.aside
      role="dialog"
      aria-label="90-second interactive reviewer tour"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
      className="no-print fixed right-3 bottom-3 left-3 z-40 rounded-2xl border border-[#006067] bg-[#06282c] p-4 text-white shadow-2xl sm:left-auto sm:w-[410px] sm:p-5"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#ffddb3]">
          <PlayCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            Interactive Demo Tour • Beat {current.number} of {total}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Exit interactive tour"
          className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Progress Track */}
      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
        <div
          className="h-full rounded-full bg-[#ffddb3] transition-all duration-200"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <h4 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold text-white">
        {current.title}
      </h4>
      <p className="mt-1 text-xs leading-relaxed text-teal-100">
        {current.description}
      </p>

      <div className="mt-2.5 flex items-start gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-[11px] text-[#ffddb3]">
        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{current.highlightNote}</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            disabled={stepIndex === 0}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full border border-white/25 px-3 py-1 text-xs font-bold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            Previous
          </button>

          {stepIndex < total - 1 ? (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full bg-[#ffddb3] px-3.5 py-1 text-xs font-bold text-[#291800] transition hover:bg-white"
            >
              Next
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </button>
          ) : (
            <Link
              href="/evaluation"
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[#ffddb3] px-3.5 py-1 text-xs font-bold text-[#291800] transition hover:bg-white"
            >
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              Open Evaluation Page
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer text-[11px] font-semibold text-teal-200 underline hover:text-white"
        >
          Exit Tour
        </button>
      </div>
    </m.aside>
    </MotionFeatureBoundary>
  );
}
