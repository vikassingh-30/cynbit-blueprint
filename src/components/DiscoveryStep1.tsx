"use client";

import {
  Bot,
  Building2,
  Check,
  Cloud,
  Cpu,
  FileSpreadsheet,
  GraduationCap,
  HelpCircle,
  LayoutGrid,
  PhoneCall,
  RefreshCw,
  Star,
  TrendingUp,
} from "lucide-react";
import {
  INDUSTRY_OPTIONS,
  MATURITY_OPTIONS,
  OBJECTIVE_OPTIONS,
} from "@/data/catalog";
import type {
  BusinessObjectiveId,
  DiscoveryInput,
  IndustryId,
  MaturityId,
} from "@/types/blueprint";

const OBJECTIVE_ICONS: Record<
  BusinessObjectiveId,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  "lead-automation": Bot,
  "document-processing": FileSpreadsheet,
  "voice-support": PhoneCall,
  "embed-ai": Cpu,
  "build-platform": LayoutGrid,
  "scale-cloud": Cloud,
  "modernize-legacy": RefreshCw,
  "property-operations": Building2,
  "reputation-management": Star,
  "career-skill-platform": GraduationCap,
  "search-conversion": TrendingUp,
  unsure: HelpCircle,
};

interface DiscoveryStep1Props {
  input: DiscoveryInput;
  errorMessage?: string;
  onToggleObjective: (id: BusinessObjectiveId) => void;
  onChangeIndustry: (industry: IndustryId) => void;
  onChangeIndustryOther: (value: string) => void;
  onChangeMaturity: (maturity: MaturityId) => void;
  onContinue: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}

export function DiscoveryStep1({
  input,
  errorMessage,
  onToggleObjective,
  onChangeIndustry,
  onChangeIndustryOther,
  onChangeMaturity,
  onContinue,
  headingRef,
}: DiscoveryStep1Props) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#774e00]">
          Step 1 of 4 — Business Objectives
        </p>
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-[#181c1d] focus:outline-none sm:text-2xl"
        >
          What outcome are you trying to achieve?
        </h3>
        <p className="mt-1 text-sm text-[#3e494a]">
          Select up to 4 goals in plain business language, or pick{" "}
          <span className="font-semibold text-[#181c1d]">Not sure yet</span> to
          explore step by step.
        </p>
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-bold text-[#181c1d]">
          Primary business goal or operational problem (1–4 selections)
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {OBJECTIVE_OPTIONS.map((option) => {
            const selected = input.objectives.includes(option.id);
            const Icon = OBJECTIVE_ICONS[option.id];
            return (
              <label
                key={option.id}
                className={`group flex min-h-[44px] cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition duration-200 hover:-translate-y-0.5 active:scale-[0.99] has-focus-visible:ring-2 has-focus-visible:ring-[#006067] has-focus-visible:ring-offset-2 sm:p-4 ${
                  selected
                    ? "border-[#006067] bg-gradient-to-br from-[#e6f2f3]/80 to-white shadow-sm ring-1 ring-[#006067]"
                    : "border-[#bdc9ca]/65 bg-[#f7fafa] hover:border-[#006067]/60 hover:bg-white hover:shadow-xs"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => onToggleObjective(option.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                    selected
                      ? "scale-105 border-[#006067] bg-[#006067] text-white shadow-[0_6px_16px_-6px_rgba(0,96,103,0.55)]"
                      : "border-[#bdc9ca]/70 bg-white text-[#006067] group-hover:border-[#006067]"
                  }`}
                >
                  {selected ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Icon className="h-4 w-4" aria-hidden />
                  )}
                </span>
                <span className="space-y-0.5">
                  <span className="block text-sm font-bold text-[#181c1d]">
                    {option.label}
                  </span>
                  {option.description ? (
                    <span className="block text-xs leading-relaxed text-[#3e494a]">
                      {option.description}
                    </span>
                  ) : null}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="discovery-industry"
            className="block text-sm font-bold text-[#181c1d]"
          >
            Industry or domain
          </label>
          <select
            id="discovery-industry"
            value={input.industry}
            onChange={(e) => onChangeIndustry(e.target.value as IndustryId)}
            className="mt-2 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d] transition focus:border-[#006067]"
          >
            {INDUSTRY_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {input.industry === "other" ? (
          <div>
            <label
              htmlFor="discovery-industry-other"
              className="block text-sm font-bold text-[#181c1d]"
            >
              Specify your industry (optional)
            </label>
            <input
              id="discovery-industry-other"
              type="text"
              maxLength={80}
              value={input.industryOther ?? ""}
              onChange={(e) => onChangeIndustryOther(e.target.value)}
              placeholder="e.g. Manufacturing, Legal Ops"
              className="mt-2 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
            />
          </div>
        ) : null}
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-bold text-[#181c1d]">
          Current business or technical maturity
        </legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {MATURITY_OPTIONS.map((option) => {
            const selected = input.maturity === option.id;
            return (
              <label
                key={option.id}
                className={`flex min-h-[44px] cursor-pointer items-start gap-2.5 rounded-2xl border p-3.5 transition duration-150 hover:-translate-y-0.5 has-focus-visible:ring-2 has-focus-visible:ring-[#006067] has-focus-visible:ring-offset-2 ${
                  selected
                    ? "border-[#006067] bg-[#006067]/[0.06] ring-1 ring-[#006067]"
                    : "border-[#bdc9ca]/65 bg-[#f7fafa] hover:border-[#006067]/55 hover:bg-white"
                }`}
              >
                <input
                  type="radio"
                  name="discovery-maturity"
                  value={option.id}
                  checked={selected}
                  onChange={() => onChangeMaturity(option.id)}
                  className="mt-1 h-4 w-4 accent-[#006067]"
                />
                <span>
                  <span className="block text-sm font-bold text-[#181c1d]">
                    {option.label}
                  </span>
                  {option.description ? (
                    <span className="mt-0.5 block text-xs leading-relaxed text-[#3e494a]">
                      {option.description}
                    </span>
                  ) : null}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {errorMessage ? (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800"
        >
          {errorMessage}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#bdc9ca]/35 pt-4">
        <details className="text-xs text-[#3e494a]">
          <summary className="cursor-pointer font-semibold text-[#006067] hover:underline">
            How these plain-English choices map to architecture
          </summary>
          <p className="mt-1 max-w-md text-[11px] leading-relaxed">
            Goals select matching Cynbit services and SaaS platforms, then filter Step 2 so only relevant scoping questions appear.
          </p>
        </details>
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#006067] px-6 py-2.5 text-sm font-bold text-white shadow-xs transition duration-150 hover:-translate-y-0.5 hover:bg-[#007b83] hover:shadow-md"
        >
          Continue to Adaptive Questions
        </button>
      </div>
    </div>
  );
}
