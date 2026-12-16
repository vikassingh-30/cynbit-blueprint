"use client";

import { useMemo, useRef, useState } from "react";
import { AlertCircle, Compass, Sparkles, X } from "lucide-react";
import {
  CYNBIT_PRODUCTS,
  CYNBIT_SERVICES,
  DEMO_SCENARIOS,
  SERVICE_TRACK_LABELS,
} from "@/data/catalog";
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
import { BlueprintResultView } from "./BlueprintResultView";
import { DiscoveryStep1 } from "./DiscoveryStep1";
import { DiscoveryStep2 } from "./DiscoveryStep2";
import { DiscoveryStep3 } from "./DiscoveryStep3";
import { QuickInquiryForm } from "./QuickInquiryForm";

interface BlueprintWorkspaceProps {
  initialContext: ParsedUrlContext;
}

const STEP_LABELS = [
  { step: 1 as const, label: "1. Objectives" },
  { step: 2 as const, label: "2. Adaptive Scope" },
  { step: 3 as const, label: "3. Constraints" },
  { step: 4 as const, label: "4. Blueprint" },
];

export function BlueprintWorkspace({
  initialContext,
}: BlueprintWorkspaceProps) {
  const [mode, setMode] = useState<BlueprintMode>(initialContext.mode);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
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

  const currentFingerprint = useMemo(() => JSON.stringify(input), [input]);
  const isBlueprintStale =
    blueprint !== null && blueprintFingerprint !== currentFingerprint;

  function focusStepHeading(targetStep: 1 | 2 | 3 | 4) {
    window.requestAnimationFrame(() => {
      if (targetStep === 1) step1HeadingRef.current?.focus();
      if (targetStep === 2) step2HeadingRef.current?.focus();
      if (targetStep === 3) step3HeadingRef.current?.focus();
      if (targetStep === 4) step4HeadingRef.current?.focus();
    });
  }

  function goToStep(targetStep: 1 | 2 | 3 | 4) {
    setStep(targetStep);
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
      return {
        ...next,
        adaptive: pruneAdaptiveSignals(next.adaptive, nextGroups),
      };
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
        setStep1Error("Select up to 4 primary objectives to keep scope focused.");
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
    setInput((prev) => {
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
    setInput((prev) => ({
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
    setInput((prev) => ({ ...prev, [key]: value }));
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
    setInput(createInitialDiscoveryInput(nextContext));
    setBlueprint(null);
    setBlueprintFingerprint(null);
  }

  function handleClearContext() {
    applyCleanInput((prev) => ({ ...prev, entryContext: undefined }));
  }

  async function runRecommendationRequest(payloadInput: DiscoveryInput) {
    setIsGenerating(true);
    setApiError(undefined);
    setStep3Error(undefined);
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
      setApiError(
        "Network error while contacting the recommendation endpoint. Please retry."
      );
    } finally {
      setIsGenerating(false);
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

  const contextSelectValue = input.entryContext
    ? `${input.entryContext.kind}:${input.entryContext.id}`
    : "";

  return (
    <section
      id="blueprint-builder"
      aria-label="The Blueprint Interactive Discovery Builder"
      className="scroll-mt-20 rounded-[2rem] border border-[#bdc9ca]/55 bg-white p-5 shadow-sm sm:p-8"
    >
      {/* Top Mode Switcher + Context Summary */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#bdc9ca]/35 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#006067]">
            The Blueprint — Interactive Workspace
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#181c1d]">
            Choose your inquiry style
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Blueprint inquiry mode"
          className="inline-flex rounded-full bg-[#f1f4f4] p-1"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              const nextMode = mode === "guided" ? "quick" : "guided";
              setMode(nextMode);
              window.requestAnimationFrame(() => {
                document
                  .getElementById(nextMode === "guided" ? "tab-guided" : "tab-quick")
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
            className={`min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
              mode === "guided"
                ? "bg-[#006067] text-white shadow-xs"
                : "text-[#3e494a] hover:text-[#181c1d]"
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
            className={`min-h-[40px] cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
              mode === "quick"
                ? "bg-[#006067] text-white shadow-xs"
                : "text-[#3e494a] hover:text-[#181c1d]"
            }`}
          >
            Quick Inquiry
          </button>
        </div>
      </div>

      {/* URL Warnings (malformed, unknown, or conflicting parameters) */}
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

      {/* Context-Aware Origin Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#f7fafa] px-4 py-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <Compass className="h-4 w-4 shrink-0 text-[#006067]" />
          {input.entryContext ? (
            <span className="text-[#181c1d]">
              <strong>Originating Context:</strong>{" "}
              <span className="font-bold text-[#006067]">
                {input.entryContext.label}
              </span>{" "}
              ({input.entryContext.kind}) — treated as an advisory starting
              preference.
            </span>
          ) : (
            <span className="text-[#3e494a]">
              <strong>No service/product context preset.</strong> Optionally
              choose one or answer Step 1 from scratch.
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
            className="min-h-[38px] rounded-full border border-[#bdc9ca] bg-white px-3 py-1 text-xs font-semibold text-[#181c1d]"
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
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-full border border-[#bdc9ca] bg-white px-3 py-1 font-bold text-[#3e494a] hover:text-[#181c1d]"
            >
              <X className="h-3.5 w-3.5" />
              Clear
            </button>
          ) : null}
        </div>
      </div>

      {mode === "guided" ? (
        <div
          id="panel-guided"
          role="tabpanel"
          aria-labelledby="tab-guided"
          className="mt-6 space-y-6"
        >
          {/* 3 Reviewer Demo Scenarios */}
          <div className="rounded-2xl border border-[#bdc9ca]/45 bg-[#f1f4f4] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#774e00]" />
                <p className="text-xs font-bold uppercase tracking-wider text-[#181c1d]">
                  Example Scenarios (populates Steps 1–3 &amp; runs live engine)
                </p>
              </div>
              {activeScenarioId ? (
                <span className="text-[11px] font-semibold text-[#006067]">
                  Scenario loaded — click Steps 1–3 below to edit any answer
                </span>
              ) : null}
            </div>

            <div className="mt-3 grid gap-2.5 md:grid-cols-3">
              {DEMO_SCENARIOS.map((scenario) => {
                const active = activeScenarioId === scenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => handleRunScenario(scenario)}
                    className={`min-h-[44px] cursor-pointer rounded-xl border p-3 text-left transition ${
                      active
                        ? "border-[#006067] bg-white ring-1 ring-[#006067]"
                        : "border-[#bdc9ca]/60 bg-white hover:border-[#006067]/60"
                    }`}
                  >
                    <span className="inline-block rounded-full bg-[#ffddb3] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#291800]">
                      {scenario.badge}
                    </span>
                    <span className="mt-1.5 block font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold text-[#181c1d]">
                      {scenario.title}
                    </span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-[#3e494a]">
                      {scenario.summary}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Step Progress Bar */}
          <nav aria-label="Discovery progress" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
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

          {isBlueprintStale && step !== 4 ? (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#774e00]/25 bg-[#ffddb3]/45 px-4 py-2.5 text-xs text-[#291800]"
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

          {/* Active Step Content */}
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
                  setStep1Error("Please select at least one goal or 'Not sure yet'.");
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

          {step === 4 ? (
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
          ) : null}
        </div>
      ) : (
        <div
          id="panel-quick"
          role="tabpanel"
          aria-labelledby="tab-quick"
          className="mt-6"
        >
          <QuickInquiryForm
            entryContext={input.entryContext}
            onClearContext={handleClearContext}
            onSwitchToGuided={() => setMode("guided")}
          />
        </div>
      )}
    </section>
  );
}
