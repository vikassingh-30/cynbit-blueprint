"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import {
  AlertCircle,
  BookmarkCheck,
  Compass,
  PlayCircle,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import {
  CYNBIT_PRODUCTS,
  CYNBIT_SERVICES,
  DEMO_SCENARIOS,
  SERVICE_TRACK_LABELS,
} from "@/data/catalog";
import { computeRequirementSummary } from "@/lib/blueprint/completeness";
import {
  clearNonSensitiveDraft,
  DRAFT_STORAGE_KEY,
  loadNonSensitiveDraft,
  saveNonSensitiveDraft,
  type SavedDiscoveryDraft,
} from "@/lib/blueprint/draftStorage";
import {
  createInitialDiscoveryInput,
  getActiveAdaptiveGroups,
  pruneAdaptiveSignals,
} from "@/lib/validation/blueprint";
import type {
  AdaptiveSignals,
  BlueprintMode,
  BusinessObjectiveId,
  DemoScenarioPreset,
  DiscoveryInput,
  EntryContext,
  IndustryId,
  InquiryChannelId,
  MaturityId,
  ParsedUrlContext,
  StructuredBlueprint,
} from "@/types/blueprint";
import { DiscoveryStep1 } from "./DiscoveryStep1";
import { LiveSummaryPanel } from "./LiveSummaryPanel";
import { useMotionPreference } from "./MotionProvider";

const DiscoveryStep2 = dynamic(
  () => import("./DiscoveryStep2").then((mod) => mod.DiscoveryStep2),
  { ssr: false }
);
const DiscoveryStep3 = dynamic(
  () => import("./DiscoveryStep3").then((mod) => mod.DiscoveryStep3),
  { ssr: false }
);
const BlueprintResultView = dynamic(
  () => import("./BlueprintResultView").then((mod) => mod.BlueprintResultView),
  { ssr: false }
);
const QuickInquiryForm = dynamic(() =>
  import("./QuickInquiryForm").then((mod) => mod.QuickInquiryForm)
);
const ReviewerTour = dynamic(
  () => import("./ReviewerTour").then((mod) => mod.ReviewerTour),
  { ssr: false }
);

interface BlueprintWorkspaceProps {
  initialContext: ParsedUrlContext;
}

const STEP_LABELS = [
  { step: 1 as const, label: "1. Objectives" },
  { step: 2 as const, label: "2. Adaptive Scope" },
  { step: 3 as const, label: "3. Constraints" },
  { step: 4 as const, label: "4. Blueprint" },
];

let cachedDraftRaw: string | null = null;
let cachedDraftObj: SavedDiscoveryDraft | null = null;

function subscribeToDraftStore(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => onStoreChange();
  window.addEventListener("storage", handler);
  window.addEventListener("cb-draft-change", handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("cb-draft-change", handler);
  };
}

function getDraftSnapshot(): SavedDiscoveryDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (raw === cachedDraftRaw) return cachedDraftObj;
    cachedDraftRaw = raw;
    cachedDraftObj = loadNonSensitiveDraft();
    return cachedDraftObj;
  } catch {
    return null;
  }
}

export function BlueprintWorkspace({
  initialContext,
}: BlueprintWorkspaceProps) {
  const { prefersReducedMotion } = useMotionPreference();
  const [mode, setMode] = useState<BlueprintMode>(initialContext.mode);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [stepDirection, setStepDirection] = useState<"forward" | "backward">(
    "forward"
  );
  const [input, setInput] = useState<DiscoveryInput>(() =>
    createInitialDiscoveryInput(initialContext.entryContext)
  );
  const [urlWarnings, setUrlWarnings] = useState<string[]>(
    initialContext.warnings
  );
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);
  const [step1Error, setStep1Error] = useState<string | undefined>();
  const [step3Error, setStep3Error] = useState<string | undefined>();
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiError, setApiError] = useState<string | undefined>();
  const [blueprint, setBlueprint] = useState<StructuredBlueprint | null>(null);
  const [blueprintFingerprint, setBlueprintFingerprint] = useState<string | null>(
    null
  );
  const [saveDraftOptIn, setSaveDraftOptIn] = useState(false);
  const [draftBannerDismissed, setDraftBannerDismissed] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStepIndex, setTourStepIndex] = useState(0);

  const savedDraft = useSyncExternalStore(
    subscribeToDraftStore,
    getDraftSnapshot,
    () => null
  );

  const requestSeqRef = useRef(0);
  const step1HeadingRef = useRef<HTMLHeadingElement | null>(null);
  const step2HeadingRef = useRef<HTMLHeadingElement | null>(null);
  const step3HeadingRef = useRef<HTMLHeadingElement | null>(null);
  const step4HeadingRef = useRef<HTMLHeadingElement | null>(null);

  const activeAdaptiveGroups = useMemo(
    () =>
      getActiveAdaptiveGroups({
        objectives: input.objectives,
        industry: input.industry,
        maturity: input.maturity,
        entryContext: input.entryContext,
      }),
    [input.objectives, input.industry, input.maturity, input.entryContext]
  );

  const liveSummary = useMemo(() => computeRequirementSummary(input), [input]);

  const currentFingerprint = useMemo(() => JSON.stringify(input), [input]);
  const isBlueprintStale =
    blueprint !== null && blueprintFingerprint !== currentFingerprint;

  function focusStepHeading(targetStep: 1 | 2 | 3 | 4) {
    const attemptFocus = (triesRemaining: number) => {
      const target =
        targetStep === 1
          ? step1HeadingRef.current
          : targetStep === 2
            ? step2HeadingRef.current
            : targetStep === 3
              ? step3HeadingRef.current
              : step4HeadingRef.current;
      if (target) {
        target.focus();
        return;
      }
      if (triesRemaining > 0) {
        window.setTimeout(() => attemptFocus(triesRemaining - 1), 40);
      }
    };
    window.requestAnimationFrame(() => attemptFocus(8));
  }

  function goToStep(targetStep: 1 | 2 | 3 | 4) {
    setStepDirection(targetStep >= step ? "forward" : "backward");
    setStep(targetStep);
    if (saveDraftOptIn && targetStep !== 4) {
      saveNonSensitiveDraft(input, targetStep);
      window.dispatchEvent(new Event("cb-draft-change"));
    }
    focusStepHeading(targetStep);
  }

  function applyCleanInput(updater: (prev: DiscoveryInput) => DiscoveryInput) {
    setActiveScenarioId(null);
    setInput((prev) => {
      const next = updater(prev);
      const nextGroups = getActiveAdaptiveGroups({
        objectives: next.objectives,
        industry: next.industry,
        maturity: next.maturity,
        entryContext: next.entryContext,
      });
      const cleaned: DiscoveryInput = {
        ...next,
        adaptive: pruneAdaptiveSignals(next.adaptive, nextGroups),
      };
      if (saveDraftOptIn) {
        saveNonSensitiveDraft(cleaned, step === 4 ? 3 : step);
        window.dispatchEvent(new Event("cb-draft-change"));
      }
      return cleaned;
    });
  }

  function handleToggleObjective(id: BusinessObjectiveId) {
    setStep1Error(undefined);
    applyCleanInput((prev) => {
      if (id === "unsure") {
        return { ...prev, objectives: ["unsure"] };
      }

      const withoutUnsure = prev.objectives.filter((o) => o !== "unsure");
      if (withoutUnsure.includes(id)) {
        const next = withoutUnsure.filter((o) => o !== id);
        return {
          ...prev,
          objectives: next.length > 0 ? next : ["unsure"],
        };
      }

      if (withoutUnsure.length >= 4) {
        setStep1Error(
          "Select up to 4 primary objectives to keep scope focused."
        );
        return prev;
      }

      return { ...prev, objectives: [...withoutUnsure, id] };
    });
  }

  function handleChangeIndustry(industry: IndustryId) {
    applyCleanInput((prev) => ({
      ...prev,
      industry,
      industryOther: industry === "other" ? prev.industryOther : undefined,
    }));
  }

  function handleChangeIndustryOther(value: string) {
    setActiveScenarioId(null);
    setInput((prev) => ({ ...prev, industryOther: value }));
  }

  function handleChangeMaturity(maturity: MaturityId) {
    applyCleanInput((prev) => ({ ...prev, maturity }));
  }

  function handleToggleChannel(channel: InquiryChannelId) {
    setActiveScenarioId(null);
    applyCleanInput((prev) => {
      const existing = prev.adaptive.inquiryChannels ?? [];
      if (channel === "not-sure") {
        return {
          ...prev,
          adaptive: { ...prev.adaptive, inquiryChannels: ["not-sure"] },
        };
      }
      const withoutUnsure = existing.filter((c) => c !== "not-sure");
      const next = withoutUnsure.includes(channel)
        ? withoutUnsure.filter((c) => c !== channel)
        : [...withoutUnsure, channel];
      return {
        ...prev,
        adaptive: { ...prev.adaptive, inquiryChannels: next },
      };
    });
  }

  function handleUpdateAdaptive<K extends keyof AdaptiveSignals>(
    key: K,
    value: AdaptiveSignals[K]
  ) {
    setActiveScenarioId(null);
    applyCleanInput((prev) => ({
      ...prev,
      adaptive: { ...prev.adaptive, [key]: value },
    }));
  }

  function handleUpdateStep3Field<
    K extends
      | "teamScale"
      | "timeline"
      | "priority"
      | "clarity"
      | "currentTech"
      | "optionalBudgetNote"
      | "projectNotes",
  >(key: K, value: DiscoveryInput[K]) {
    setStep3Error(undefined);
    setActiveScenarioId(null);
    setInput((prev) => {
      const next = { ...prev, [key]: value };
      if (
        saveDraftOptIn &&
        (key === "teamScale" ||
          key === "timeline" ||
          key === "priority" ||
          key === "clarity")
      ) {
        saveNonSensitiveDraft(next, step === 4 ? 3 : step);
        window.dispatchEvent(new Event("cb-draft-change"));
      }
      return next;
    });
  }

  function handleChangeContextValue(rawValue: string) {
    if (!rawValue) {
      applyCleanInput((prev) => ({ ...prev, entryContext: undefined }));
      return;
    }

    const [kind, id] = rawValue.split(":") as [EntryContext["kind"], string];
    let nextContext: EntryContext | undefined;

    if (kind === "service") {
      const svc = CYNBIT_SERVICES.find((s) => s.id === id);
      if (svc) nextContext = { kind: "service", id: svc.id, label: svc.name };
    } else if (kind === "product") {
      const prod = CYNBIT_PRODUCTS.find((p) => p.id === id);
      if (prod) nextContext = { kind: "product", id: prod.id, label: prod.name };
    } else if (kind === "track") {
      const label =
        SERVICE_TRACK_LABELS[id as keyof typeof SERVICE_TRACK_LABELS];
      if (label) {
        nextContext = {
          kind: "track",
          id: id as EntryContext["id"],
          label,
        };
      }
    }

    if (!nextContext) return;
    setActiveScenarioId(null);
    const resetInput = createInitialDiscoveryInput(nextContext);
    setInput(resetInput);
    setBlueprint(null);
    setBlueprintFingerprint(null);
    if (saveDraftOptIn) {
      saveNonSensitiveDraft(resetInput, 1);
      window.dispatchEvent(new Event("cb-draft-change"));
    }
  }

  function handleClearContext() {
    applyCleanInput((prev) => ({ ...prev, entryContext: undefined }));
  }

  async function runRecommendationRequest(payloadInput: DiscoveryInput) {
    const seq = ++requestSeqRef.current;
    setIsGenerating(true);
    setApiError(undefined);
    setStep3Error(undefined);
    setStepDirection("forward");
    setStep(4);
    focusStepHeading(4);

    const requestFingerprint = JSON.stringify(payloadInput);

    try {
      const response = await fetch("/api/blueprint/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payloadInput),
      });

      const data = await response.json();
      if (seq !== requestSeqRef.current) return;

      if (!response.ok) {
        const message =
          data.error || "Unable to validate your discovery answers.";
        setApiError(message);
        setStep3Error(message);
        return;
      }

      setBlueprint(data.blueprint);
      setBlueprintFingerprint(requestFingerprint);
    } catch {
      if (seq !== requestSeqRef.current) return;
      setApiError(
        "Network error while contacting the recommendation endpoint. Please retry."
      );
    } finally {
      if (seq === requestSeqRef.current) {
        setIsGenerating(false);
      }
    }
  }

  function handleRunScenario(preset: DemoScenarioPreset) {
    setMode("guided");
    setActiveScenarioId(preset.id);
    setUrlWarnings([]);
    setStep1Error(undefined);
    setStep3Error(undefined);
    const scenarioInput: DiscoveryInput = { ...preset.input };
    setInput(scenarioInput);
    void runRecommendationRequest(scenarioInput);
  }

  function handleToggleSaveDraft(checked: boolean) {
    setSaveDraftOptIn(checked);
    if (checked) {
      saveNonSensitiveDraft(input, step === 4 ? 3 : step);
      setDraftBannerDismissed(true);
    } else {
      clearNonSensitiveDraft();
    }
    window.dispatchEvent(new Event("cb-draft-change"));
  }

  function handleRestoreDraft() {
    if (!savedDraft) return;
    setMode("guided");
    setInput({
      ...createInitialDiscoveryInput(savedDraft.selections.entryContext),
      ...savedDraft.selections,
    });
    setStep(savedDraft.step);
    setSaveDraftOptIn(true);
    setDraftBannerDismissed(true);
    setBlueprint(null);
    setBlueprintFingerprint(null);
  }

  function handleResetDiscovery() {
    clearNonSensitiveDraft();
    setSaveDraftOptIn(false);
    setDraftBannerDismissed(true);
    setActiveScenarioId(null);
    setStep1Error(undefined);
    setStep3Error(undefined);
    setApiError(undefined);
    setBlueprint(null);
    setBlueprintFingerprint(null);
    setInput(createInitialDiscoveryInput(initialContext.entryContext));
    setStepDirection("backward");
    setStep(1);
    window.dispatchEvent(new Event("cb-draft-change"));
  }

  function buildTourStepInput(targetIdx: number): DiscoveryInput {
    const baseCtx: EntryContext = {
      kind: "service",
      id: "llm-automation",
      label: "LLM Automation",
    };
    const base = createInitialDiscoveryInput(baseCtx);
    if (targetIdx === 0) return base;

    const withStep1: DiscoveryInput = {
      ...base,
      objectives: ["document-processing"],
      industry: "fintech-financial",
      maturity: "manual-spreadsheets",
    };
    if (targetIdx === 1) return withStep1;

    const withStep2: DiscoveryInput = {
      ...withStep1,
      adaptive: {
        workflowBottleneck: "pdfs-invoices-forms",
        existingWorkspaceTools: "spreadsheets-email",
      },
    };
    if (targetIdx === 2) return withStep2;

    return {
      ...withStep2,
      teamScale: "11-50",
      timeline: "1-2-months",
      priority: "eliminate-manual-work",
      clarity: "goal-known-need-options",
      currentTech: "Shared inbox, invoice PDFs & spreadsheets",
    };
  }

  function applyTourStep(targetIdx: number) {
    setMode("guided");
    setActiveScenarioId(null);
    setUrlWarnings([]);
    setStep1Error(undefined);
    setStep3Error(undefined);
    setTourOpen(true);
    setTourStepIndex(targetIdx);

    const nextInput = buildTourStepInput(targetIdx);
    setInput(nextInput);

    if (targetIdx === 0) {
      setBlueprint(null);
      setBlueprintFingerprint(null);
      setStepDirection("backward");
      setStep(1);
      document
        .getElementById("blueprint-builder")
        ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      return;
    }

    if (targetIdx === 1) {
      setStepDirection("forward");
      setStep(1);
      focusStepHeading(1);
      return;
    }

    if (targetIdx === 2) {
      setStepDirection("forward");
      setStep(2);
      focusStepHeading(2);
      return;
    }

    if (targetIdx === 3) {
      setStepDirection("forward");
      setStep(3);
      focusStepHeading(3);
      return;
    }

    if (targetIdx === 4) {
      void runRecommendationRequest(nextInput);
      return;
    }

    if (targetIdx === 5) {
      if (!blueprint) {
        void runRecommendationRequest(nextInput);
      } else {
        setStep(4);
      }
      window.setTimeout(() => {
        const archEl = document.getElementById("result-architecture");
        archEl?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
        const buttons = archEl?.querySelectorAll("button[aria-pressed]") ?? [];
        for (const btn of buttons) {
          if (btn.textContent?.includes("Human Review")) {
            (btn as HTMLButtonElement).click();
            break;
          }
        }
      }, 150);
      return;
    }

    if (targetIdx === 6) {
      window.setTimeout(() => {
        document
          .getElementById("result-estimator")
          ?.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
      }, 100);
    }
  }

  useEffect(() => {
    const startFromHero = () => {
      const base = createInitialDiscoveryInput({
        kind: "service",
        id: "llm-automation",
        label: "LLM Automation",
      });
      setMode("guided");
      setActiveScenarioId(null);
      setUrlWarnings([]);
      setStep1Error(undefined);
      setStep3Error(undefined);
      setBlueprint(null);
      setBlueprintFingerprint(null);
      setInput(base);
      setStepDirection("backward");
      setStep(1);
      setTourStepIndex(0);
      setTourOpen(true);
      document
        .getElementById("blueprint-builder")
        ?.scrollIntoView({ behavior: "smooth" });
    };
    window.addEventListener("cb-start-reviewer-tour", startFromHero);
    return () => {
      window.removeEventListener("cb-start-reviewer-tour", startFromHero);
    };
  }, []);

  const contextSelectValue = input.entryContext
    ? `${input.entryContext.kind}:${input.entryContext.id}`
    : "";

  const progressPercent = Math.round((step / 4) * 100);
  const stepMotionClass =
    stepDirection === "forward" ? "cb-step-forward" : "cb-step-backward";

  return (
    <section
      id="blueprint-builder"
      aria-label="The Blueprint Interactive Discovery Builder"
      className="scroll-mt-20 overflow-hidden rounded-[2rem] border border-[#006067]/25 bg-white shadow-[0_24px_60px_-28px_rgba(4,27,30,0.28)]"
    >
      {/* Interactive Top Studio Command Bar (hidden in @media print) */}
      <div className="no-print bg-[#041b1e] px-5 py-5 text-white sm:px-8 sm:py-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#ffddb3]">
              The Blueprint — Interactive Workspace
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-white sm:text-3xl">
              Choose your inquiry style
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Blueprint inquiry mode"
            className="inline-flex rounded-full border border-white/20 bg-black/35 p-1"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                const nextMode = mode === "guided" ? "quick" : "guided";
                setMode(nextMode);
                window.requestAnimationFrame(() => {
                  document
                    .getElementById(
                      nextMode === "guided" ? "tab-guided" : "tab-quick"
                    )
                    ?.focus();
                });
              }
            }}
          >
            <button
              id="tab-guided"
              type="button"
              role="tab"
              aria-selected={mode === "guided"}
              aria-controls="panel-guided"
              tabIndex={mode === "guided" ? 0 : -1}
              onClick={() => setMode("guided")}
              className={`min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200 ${
                mode === "guided"
                  ? "bg-[#ffddb3] text-[#291800] shadow-xs"
                  : "text-[#cbe7e8] hover:text-white"
              }`}
            >
              Guided Discovery
            </button>
            <button
              id="tab-quick"
              type="button"
              role="tab"
              aria-selected={mode === "quick"}
              aria-controls="panel-quick"
              tabIndex={mode === "quick" ? 0 : -1}
              onClick={() => setMode("quick")}
              className={`min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200 ${
                mode === "quick"
                  ? "bg-[#ffddb3] text-[#291800] shadow-xs"
                  : "text-[#cbe7e8] hover:text-white"
              }`}
            >
              Quick Inquiry
            </button>
          </div>
        </div>

        {/* Optional Draft Recovery Banner (shown only when saved draft exists & user didn't pass URL preset) */}
        {savedDraft && !draftBannerDismissed && !initialContext.entryContext ? (
          <div
            role="region"
            aria-label="Saved discovery draft"
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#006067]/25 bg-[#006067]/5 px-4 py-3 text-xs"
          >
            <div className="flex items-center gap-2 text-[#181c1d]">
              <BookmarkCheck
                className="h-4 w-4 shrink-0 text-[#006067]"
                aria-hidden="true"
              />
              <span>
                You have a non-sensitive discovery draft saved locally (Step{" "}
                {savedDraft.step}). Restore selections?
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleRestoreDraft}
                className="cursor-pointer rounded-lg bg-[#006067] px-3 py-1.5 font-bold text-white hover:bg-[#007b83]"
              >
                Restore Draft
              </button>
              <button
                type="button"
                onClick={() => {
                  clearNonSensitiveDraft();
                  setDraftBannerDismissed(true);
                  window.dispatchEvent(new Event("cb-draft-change"));
                }}
                className="cursor-pointer rounded-lg border border-[#bdc9ca] bg-white px-3 py-1.5 font-bold text-[#3e494a] hover:text-[#181c1d]"
              >
                Discard Draft
              </button>
            </div>
          </div>
        ) : null}

        {/* URL Warnings */}
        {urlWarnings.length > 0 ? (
          <div
            role="status"
            className="mt-4 flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[#774e00]/25 bg-[#ffddb3]/45 px-4 py-3 text-xs text-[#291800]"
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#774e00]" />
              <ul className="space-y-0.5">
                {urlWarnings.map((warning) => (
                  <li key={warning}>{warning}</li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => setUrlWarnings([])}
              className="cursor-pointer font-bold underline"
            >
              Dismiss
            </button>
          </div>
        ) : null}

        {/* Context-Aware Origin Controls inside Dark Console */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#06282c] px-4 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <Compass className="h-4 w-4 shrink-0 text-[#5eead4]" />
            {input.entryContext ? (
              <span className="text-white">
                <strong>Originating Context:</strong>{" "}
                <span className="font-bold text-[#ffddb3]">
                  {input.entryContext.label}
                </span>{" "}
                ({input.entryContext.kind}) — treated as an advisory starting
                preference.
              </span>
            ) : (
              <span className="text-[#cbe7e8]">
                <strong className="text-white">No service/product context preset.</strong>{" "}
                Optionally choose one or answer Step 1 from scratch.
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="context-preference-select" className="sr-only">
              Switch originating service or product preference
            </label>
            <select
              id="context-preference-select"
              value={contextSelectValue}
              onChange={(e) => handleChangeContextValue(e.target.value)}
              className="min-h-[38px] rounded-xl border border-white/25 bg-[#041b1e] px-3 py-1 text-xs font-semibold text-white"
            >
              <option value="">General discovery (no preset)</option>
              <optgroup label="Proprietary SaaS Products">
                {CYNBIT_PRODUCTS.map((p) => (
                  <option key={p.id} value={`product:${p.id}`}>
                    Product: {p.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Cynbit Services">
                {CYNBIT_SERVICES.map((s) => (
                  <option key={s.id} value={`service:${s.id}`}>
                    Service: {s.name}
                  </option>
                ))}
              </optgroup>
            </select>

            {input.entryContext ? (
              <button
                type="button"
                onClick={handleClearContext}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-xl border border-white/25 bg-[#041b1e] px-3 py-1 font-bold text-[#ffddb3] hover:bg-white/10"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </button>
            ) : null}
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-8">
      {mode === "guided" ? (
        <div
          id="panel-guided"
          role="tabpanel"
          aria-labelledby="tab-guided"
          className="space-y-6"
        >
          {/* Reviewer Demo Scenarios + Opt-In Draft Controls */}
          <div className="no-print rounded-2xl border border-[#006067]/20 bg-[#f4f7f7] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#774e00]" />
                <p className="text-xs font-bold uppercase tracking-wider text-[#181c1d]">
                  Example Scenarios (populates Steps 1–3 &amp; runs live engine)
                </p>
              </div>
              {activeScenarioId ? (
                <span className="text-[11px] font-semibold text-[#006067]">
                  Scenario loaded — edit any field in Steps 1–3 or Live Summary
                </span>
              ) : null}
            </div>

            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {DEMO_SCENARIOS.map((scenario) => {
                const active = activeScenarioId === scenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => handleRunScenario(scenario)}
                    className={`group min-h-[44px] cursor-pointer rounded-2xl border p-3.5 text-left transition duration-150 hover:-translate-y-0.5 ${
                      active
                        ? "border-[#006067] bg-[#06282c] text-white shadow-md ring-2 ring-[#006067]/25"
                        : "border-[#bdc9ca]/65 bg-white text-[#181c1d] hover:border-[#006067]"
                    }`}
                  >
                    <span className="inline-block rounded bg-[#ffddb3] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#291800]">
                      {scenario.badge}
                    </span>
                    <span className="mt-1.5 block font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold">
                      {scenario.title}
                    </span>
                    <span
                      className={`mt-0.5 block text-[11px] leading-snug ${
                        active ? "text-[#cbe7e8]" : "text-[#3e494a]"
                      }`}
                    >
                      {scenario.summary}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#bdc9ca]/40 pt-3 text-xs">
              <label className="flex cursor-pointer items-center gap-2 text-[#181c1d]">
                <input
                  type="checkbox"
                  checked={saveDraftOptIn}
                  onChange={(e) => handleToggleSaveDraft(e.target.checked)}
                  className="h-4 w-4 accent-[#006067]"
                />
                <span>
                  Opt in: save non-sensitive selections locally (excludes text
                  notes &amp; contact info)
                </span>
              </label>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => applyTourStep(0)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#006067]/35 bg-[#e6f2f3]/85 px-3 py-1.5 text-[11px] font-bold text-[#00454a] transition hover:border-[#006067] hover:bg-[#e6f2f3]"
                >
                  <PlayCircle className="h-3.5 w-3.5 text-[#006067]" aria-hidden="true" />
                  Explore a 90s Interactive Demo
                </button>
                <button
                  type="button"
                  onClick={handleResetDiscovery}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#bdc9ca] bg-white px-3 py-1.5 text-[11px] font-bold text-[#3e494a] hover:border-[#006067] hover:text-[#181c1d]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset Discovery
                </button>
              </div>
            </div>
          </div>

          {/* Animated Gradient Step Progress Indicator */}
          <div className="no-print space-y-2.5">
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#e6e9e9]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#006067] via-[#0d9488] to-[#b45309] transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <nav
              aria-label="Discovery progress"
              className="grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {STEP_LABELS.map((item) => {
                const isCurrent = step === item.step;
                const isReachable = item.step <= 3 || blueprint !== null;
                const displayLabel =
                  item.step === 4 && isBlueprintStale
                    ? "4. Blueprint (Refresh)"
                    : item.label;

                return (
                  <button
                    key={item.step}
                    type="button"
                    disabled={!isReachable}
                    aria-current={isCurrent ? "step" : undefined}
                    onClick={() => {
                      if (isReachable) goToStep(item.step);
                    }}
                    className={`min-h-[44px] rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                      isCurrent
                        ? "border-[#006067] bg-[#006067] text-white"
                        : isReachable
                          ? "cursor-pointer border-[#bdc9ca]/60 bg-[#f7fafa] text-[#181c1d] hover:border-[#006067]"
                          : "cursor-not-allowed border-[#bdc9ca]/35 bg-[#f7fafa] text-[#3e494a]/50"
                    }`}
                  >
                    {displayLabel}
                  </button>
                );
              })}
            </nav>
          </div>

          {isBlueprintStale && step !== 4 ? (
            <div
              role="status"
              className="no-print flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#774e00]/25 bg-[#ffddb3]/45 px-4 py-2.5 text-xs text-[#291800]"
            >
              <span>
                Answers changed since your previous blueprint. Regenerate when
                ready to update recommendations and exports.
              </span>
              <button
                type="button"
                onClick={() => void runRecommendationRequest(input)}
                className="cursor-pointer font-bold text-[#006067] underline"
              >
                Regenerate Now
              </button>
            </div>
          ) : null}

          {/* Steps 1–3 with Live Blueprint Summary Panel; Step 4 full width */}
          {step <= 3 ? (
            <div className="no-print grid items-start gap-6 lg:grid-cols-12">
              <div key={step} className={`lg:col-span-8 ${stepMotionClass}`}>
                {/* Mobile expandable live summary */}
                <div className="mb-5 lg:hidden">
                  <LiveSummaryPanel
                    summary={liveSummary}
                    entryContext={input.entryContext}
                    currentStep={step}
                    isStale={isBlueprintStale}
                    onEditStep={(target) => goToStep(target)}
                  />
                </div>

                {step === 1 ? (
                  <DiscoveryStep1
                    input={input}
                    errorMessage={step1Error}
                    onToggleObjective={handleToggleObjective}
                    onChangeIndustry={handleChangeIndustry}
                    onChangeIndustryOther={handleChangeIndustryOther}
                    onChangeMaturity={handleChangeMaturity}
                    onContinue={() => {
                      if (input.objectives.length === 0) {
                        setStep1Error(
                          "Please select at least one goal or 'Not sure yet'."
                        );
                        return;
                      }
                      setStep1Error(undefined);
                      goToStep(2);
                    }}
                    headingRef={step1HeadingRef}
                  />
                ) : null}

                {step === 2 ? (
                  <DiscoveryStep2
                    adaptive={input.adaptive}
                    activeGroups={activeAdaptiveGroups}
                    onToggleChannel={handleToggleChannel}
                    onUpdateAdaptive={handleUpdateAdaptive}
                    onBack={() => goToStep(1)}
                    onContinue={() => goToStep(3)}
                    headingRef={step2HeadingRef}
                  />
                ) : null}

                {step === 3 ? (
                  <DiscoveryStep3
                    input={input}
                    isSubmitting={isGenerating}
                    errorMessage={step3Error}
                    onUpdateField={handleUpdateStep3Field}
                    onBack={() => goToStep(2)}
                    onGenerate={() => void runRecommendationRequest(input)}
                    headingRef={step3HeadingRef}
                  />
                ) : null}
              </div>

              {/* Desktop Sticky Live Summary */}
              <div className="hidden lg:col-span-4 lg:block">
                <LiveSummaryPanel
                  summary={liveSummary}
                  entryContext={input.entryContext}
                  currentStep={step}
                  isStale={isBlueprintStale}
                  onEditStep={(target) => goToStep(target)}
                />
              </div>
            </div>
          ) : (
            <div key="step-4" className={stepMotionClass}>
              <BlueprintResultView
                blueprint={blueprint}
                isLoading={isGenerating}
                isStale={isBlueprintStale}
                errorMessage={apiError}
                entryContext={input.entryContext}
                onRetry={() => void runRecommendationRequest(input)}
                onEditStep={(target) => goToStep(target)}
                headingRef={step4HeadingRef}
              />
            </div>
          )}
        </div>
      ) : (
        <div
          id="panel-quick"
          role="tabpanel"
          aria-labelledby="tab-quick"
          className="no-print"
        >
          <QuickInquiryForm
            entryContext={input.entryContext}
            onClearContext={handleClearContext}
            onSwitchToGuided={() => setMode("guided")}
          />
        </div>
      )}
      </div>

      {tourOpen ? (
        <ReviewerTour
          isOpen={tourOpen}
          stepIndex={tourStepIndex}
          onNext={() => applyTourStep(Math.min(7, tourStepIndex + 1))}
          onPrev={() => applyTourStep(Math.max(0, tourStepIndex - 1))}
          onClose={() => setTourOpen(false)}
        />
      ) : null}
    </section>
  );
}
