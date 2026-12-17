"use client";

import * as m from "motion/react-m";
import { Check } from "lucide-react";
import {
  GROWTH_FOCUS_OPTIONS,
  INFRA_STATE_OPTIONS,
  INQUIRY_CHANNEL_OPTIONS,
  LEARNING_SCOPE_OPTIONS,
  PLATFORM_SURFACE_OPTIONS,
  PRIMARY_PAIN_AREA_OPTIONS,
  PROPERTY_SCOPE_OPTIONS,
  REPETITIVE_VOLUME_OPTIONS,
  REPUTATION_SCOPE_OPTIONS,
  WORKFLOW_BOTTLENECK_OPTIONS,
  WORKSPACE_TOOL_OPTIONS,
} from "@/data/catalog";
import { FADE_UP_ITEM, SPRING_TACTILE, STAGGER_CONTAINER } from "@/lib/motion/presets";
import type { AdaptiveGroupId } from "@/lib/validation/blueprint";
import type {
  AdaptiveSignals,
  InquiryChannelId,
} from "@/types/blueprint";
import { MotionFeatureBoundary } from "./MotionFeatureBoundary";
import { useMotionPreference } from "./MotionProvider";

interface DiscoveryStep2Props {
  adaptive: AdaptiveSignals;
  activeGroups: AdaptiveGroupId[];
  onToggleChannel: (channel: InquiryChannelId) => void;
  onUpdateAdaptive: <K extends keyof AdaptiveSignals>(
    key: K,
    value: AdaptiveSignals[K]
  ) => void;
  onBack: () => void;
  onContinue: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}

function RadioOptionGroup<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  prefersReducedMotion,
}: {
  legend: string;
  name: string;
  options: readonly { id: T; label: string }[];
  value: T | undefined;
  onChange: (next: T) => void;
  prefersReducedMotion: boolean;
}) {
  return (
    <m.fieldset
      variants={FADE_UP_ITEM}
      className="space-y-2.5 rounded-2xl border border-[#bdc9ca]/55 bg-[#f7fafa] p-4 sm:p-5"
    >
      <legend className="px-1 text-sm font-bold text-[#181c1d]">
        {legend}
      </legend>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {options.map((option) => {
          const selected = value === option.id;
          return (
            <m.label
              key={option.id}
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              transition={SPRING_TACTILE}
              className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition-colors has-focus-visible:ring-2 has-focus-visible:ring-[#006067] has-focus-visible:ring-offset-2 ${
                selected
                  ? "border-[#006067] bg-white font-semibold text-[#181c1d] shadow-2xs ring-1 ring-[#006067]"
                  : "border-[#bdc9ca]/60 bg-white text-[#3e494a] hover:border-[#006067]/50"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={option.id}
                checked={selected}
                onChange={() => onChange(option.id)}
                className="h-4 w-4 shrink-0 accent-[#006067]"
              />
              <span>{option.label}</span>
            </m.label>
          );
        })}
      </div>
    </m.fieldset>
  );
}

export function DiscoveryStep2({
  adaptive,
  activeGroups,
  onToggleChannel,
  onUpdateAdaptive,
  onBack,
  onContinue,
  headingRef,
}: DiscoveryStep2Props) {
  const { prefersReducedMotion } = useMotionPreference();
  const hasGroup = (id: AdaptiveGroupId) => activeGroups.includes(id);

  return (
    <MotionFeatureBoundary>
      <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#774e00]">
            Step 2 of 4 — Adaptive Requirements
          </p>
          <span className="rounded bg-[#e6f2f3] px-2.5 py-0.5 text-[10px] font-bold text-[#006067]">
            {activeGroups.length} active branch
            {activeGroups.length === 1 ? "" : "es"} tailored
          </span>
        </div>
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-[#181c1d] focus:outline-none sm:text-2xl"
        >
          Tailored operational follow-ups
        </h3>
        <p className="mt-1 text-sm text-[#3e494a]">
          Only questions relevant to your Step 1 goals appear here. Choose{" "}
          <span className="font-semibold text-[#181c1d]">Not sure yet</span> or{" "}
          <span className="font-semibold text-[#181c1d]">Unknown</span> wherever
          you are still evaluating.
        </p>
      </div>

      <m.div
        variants={STAGGER_CONTAINER}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        className="space-y-5"
      >
        {hasGroup("support-leads") ? (
          <div className="space-y-4">
            <m.fieldset
              variants={FADE_UP_ITEM}
              className="space-y-2.5 rounded-2xl border border-[#bdc9ca]/55 bg-[#f7fafa] p-4 sm:p-5"
            >
              <legend className="px-1 text-sm font-bold text-[#181c1d]">
                Which customer or lead inquiry channels matter most?
              </legend>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {INQUIRY_CHANNEL_OPTIONS.map((option) => {
                  const selected =
                    adaptive.inquiryChannels?.includes(option.id) ?? false;
                  return (
                    <label
                      key={option.id}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm transition-colors has-focus-visible:ring-2 has-focus-visible:ring-[#006067] has-focus-visible:ring-offset-2 ${
                        selected
                          ? "border-[#006067] bg-white font-semibold text-[#181c1d] ring-1 ring-[#006067]"
                          : "border-[#bdc9ca]/60 bg-white text-[#3e494a] hover:border-[#006067]/50"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => onToggleChannel(option.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          selected
                            ? "border-[#006067] bg-[#006067] text-white"
                            : "border-[#bdc9ca] bg-white text-transparent"
                        }`}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{option.label}</span>
                    </label>
                  );
                })}
              </div>
            </m.fieldset>

            <RadioOptionGroup
              legend="How sensitive is human handoff & escalation?"
              name="repetitiveVolume"
              options={REPETITIVE_VOLUME_OPTIONS}
              value={adaptive.repetitiveVolume}
              onChange={(val) => onUpdateAdaptive("repetitiveVolume", val)}
              prefersReducedMotion={prefersReducedMotion}
            />
          </div>
        ) : null}

        {hasGroup("documents-ai") ? (
          <div className="space-y-4">
            <RadioOptionGroup
              legend="Where is the main document or AI integration bottleneck?"
              name="workflowBottleneck"
              options={WORKFLOW_BOTTLENECK_OPTIONS}
              value={adaptive.workflowBottleneck}
              onChange={(val) => onUpdateAdaptive("workflowBottleneck", val)}
              prefersReducedMotion={prefersReducedMotion}
            />
            <RadioOptionGroup
              legend="Where do these workflows live today?"
              name="existingWorkspaceTools"
              options={WORKSPACE_TOOL_OPTIONS}
              value={adaptive.existingWorkspaceTools}
              onChange={(val) =>
                onUpdateAdaptive("existingWorkspaceTools", val)
              }
              prefersReducedMotion={prefersReducedMotion}
            />
          </div>
        ) : null}

        {hasGroup("platform-cloud") ? (
          <div className="space-y-4">
            <RadioOptionGroup
              legend="What software surface or architecture scope is needed?"
              name="platformSurface"
              options={PLATFORM_SURFACE_OPTIONS}
              value={adaptive.platformSurface}
              onChange={(val) => onUpdateAdaptive("platformSurface", val)}
              prefersReducedMotion={prefersReducedMotion}
            />
            <RadioOptionGroup
              legend="What is your current cloud or hosting posture?"
              name="infraState"
              options={INFRA_STATE_OPTIONS}
              value={adaptive.infraState}
              onChange={(val) => onUpdateAdaptive("infraState", val)}
              prefersReducedMotion={prefersReducedMotion}
            />
          </div>
        ) : null}

        {hasGroup("property") ? (
          <RadioOptionGroup
            legend="Which property management workflows are the highest priority?"
            name="propertyScope"
            options={PROPERTY_SCOPE_OPTIONS}
            value={adaptive.propertyScope}
            onChange={(val) => onUpdateAdaptive("propertyScope", val)}
            prefersReducedMotion={prefersReducedMotion}
          />
        ) : null}

        {hasGroup("reputation") ? (
          <RadioOptionGroup
            legend="How are customer reviews managed across your business today?"
            name="reputationScope"
            options={REPUTATION_SCOPE_OPTIONS}
            value={adaptive.reputationScope}
            onChange={(val) => onUpdateAdaptive("reputationScope", val)}
            prefersReducedMotion={prefersReducedMotion}
          />
        ) : null}

        {hasGroup("learning") ? (
          <RadioOptionGroup
            legend="Which skill assessment or career-readiness capabilities do you need?"
            name="learningScope"
            options={LEARNING_SCOPE_OPTIONS}
            value={adaptive.learningScope}
            onChange={(val) => onUpdateAdaptive("learningScope", val)}
            prefersReducedMotion={prefersReducedMotion}
          />
        ) : null}

        {hasGroup("growth") ? (
          <RadioOptionGroup
            legend="Which growth engineering lever is most urgent?"
            name="growthFocus"
            options={GROWTH_FOCUS_OPTIONS}
            value={adaptive.growthFocus}
            onChange={(val) => onUpdateAdaptive("growthFocus", val)}
            prefersReducedMotion={prefersReducedMotion}
          />
        ) : null}

        {hasGroup("exploratory") ? (
          <RadioOptionGroup
            legend="Which day-to-day pain point feels closest to your situation?"
            name="primaryPainArea"
            options={PRIMARY_PAIN_AREA_OPTIONS}
            value={adaptive.primaryPainArea}
            onChange={(val) => onUpdateAdaptive("primaryPainArea", val)}
            prefersReducedMotion={prefersReducedMotion}
          />
        ) : null}
      </m.div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#bdc9ca]/35 pt-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#bdc9ca] bg-white px-5 py-2.5 text-sm font-bold text-[#181c1d] transition hover:border-[#006067] hover:text-[#006067]"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#006067] px-6 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#007b83]"
        >
          Continue to Project Constraints
        </button>
      </div>
    </div>
    </MotionFeatureBoundary>
  );
}
