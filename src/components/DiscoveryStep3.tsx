import {
  CLARITY_OPTIONS,
  PRIORITY_OPTIONS,
  TEAM_SCALE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/data/catalog";
import type {
  ClarityLevelId,
  DiscoveryInput,
  ProjectPriorityId,
  TeamScaleId,
  TimelineHorizonId,
} from "@/types/blueprint";

interface DiscoveryStep3Props {
  input: DiscoveryInput;
  isSubmitting: boolean;
  errorMessage?: string;
  onUpdateField: <
    K extends
      | "teamScale"
      | "timeline"
      | "priority"
      | "clarity"
      | "currentTech"
      | "optionalBudgetNote"
      | "projectNotes",
  >(
    key: K,
    value: DiscoveryInput[K]
  ) => void;
  onBack: () => void;
  onGenerate: () => void;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}

export function DiscoveryStep3({
  input,
  isSubmitting,
  errorMessage,
  onUpdateField,
  onBack,
  onGenerate,
  headingRef,
}: DiscoveryStep3Props) {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#774e00]">
          Step 3 of 4 — Project Constraints
        </p>
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-[#181c1d] focus:outline-none sm:text-2xl"
        >
          Operational scale, timeline &amp; context
        </h3>
        <p className="mt-1 text-sm text-[#3e494a]">
          Help frame feasibility and open questions. This prototype never
          invents Cynbit pricing, minimum budgets, or delivery promises.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="step3-team-scale"
            className="block text-sm font-bold text-[#181c1d]"
          >
            Team or operational scale
          </label>
          <select
            id="step3-team-scale"
            value={input.teamScale}
            onChange={(e) =>
              onUpdateField("teamScale", e.target.value as TeamScaleId)
            }
            className="mt-2 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
          >
            {TEAM_SCALE_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="step3-timeline"
            className="block text-sm font-bold text-[#181c1d]"
          >
            Timeline preference
          </label>
          <select
            id="step3-timeline"
            value={input.timeline}
            onChange={(e) =>
              onUpdateField("timeline", e.target.value as TimelineHorizonId)
            }
            className="mt-2 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
          >
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="step3-priority"
            className="block text-sm font-bold text-[#181c1d]"
          >
            Primary project priority
          </label>
          <select
            id="step3-priority"
            value={input.priority}
            onChange={(e) =>
              onUpdateField("priority", e.target.value as ProjectPriorityId)
            }
            className="mt-2 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
          >
            {PRIORITY_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="step3-clarity"
            className="block text-sm font-bold text-[#181c1d]"
          >
            Requirement clarity today
          </label>
          <select
            id="step3-clarity"
            value={input.clarity}
            onChange={(e) =>
              onUpdateField("clarity", e.target.value as ClarityLevelId)
            }
            className="mt-2 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
          >
            {CLARITY_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="step3-current-tech"
            className="block text-sm font-bold text-[#181c1d]"
          >
            Current technology or integrations (optional)
          </label>
          <input
            id="step3-current-tech"
            type="text"
            maxLength={180}
            value={input.currentTech ?? ""}
            onChange={(e) => onUpdateField("currentTech", e.target.value)}
            placeholder="e.g. Google Sheets, HubSpot, AWS, PostgreSQL"
            className="mt-2 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
          />
        </div>

        <div>
          <label
            htmlFor="step3-budget-note"
            className="block text-sm font-bold text-[#181c1d]"
          >
            User-defined budget context (optional)
          </label>
          <input
            id="step3-budget-note"
            type="text"
            maxLength={100}
            value={input.optionalBudgetNote ?? ""}
            onChange={(e) =>
              onUpdateField("optionalBudgetNote", e.target.value)
            }
            placeholder="Optional internal note (prototype quotes no prices)"
            className="mt-2 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="step3-notes"
          className="block text-sm font-bold text-[#181c1d]"
        >
          Additional project notes (optional)
        </label>
        <textarea
          id="step3-notes"
          rows={3}
          maxLength={1200}
          value={input.projectNotes ?? ""}
          onChange={(e) => onUpdateField("projectNotes", e.target.value)}
          placeholder="Share any edge cases, regulatory needs, or team workflows worth capturing in your brief."
          className="mt-2 w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
        />
      </div>

      {errorMessage ? (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800"
        >
          {errorMessage}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#bdc9ca]/35 pt-4">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#bdc9ca] bg-white px-5 py-2.5 text-sm font-bold text-[#181c1d] transition hover:border-[#006067] hover:text-[#006067] disabled:opacity-50"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onGenerate}
          disabled={isSubmitting}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#006067] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#007b83] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Generating Blueprint..." : "Generate Personalized Blueprint"}
        </button>
      </div>
    </div>
  );
}
