import { z } from "zod";
import {
  adaptiveSignalsSchema,
  CLARITY_VALUES,
  entryContextSchema,
  INDUSTRY_ID_VALUES,
  MATURITY_ID_VALUES,
  OBJECTIVE_ID_VALUES,
  PRIORITY_VALUES,
  TEAM_SCALE_VALUES,
  TIMELINE_VALUES,
} from "@/lib/validation/blueprint";
import type { DiscoveryInput } from "@/types/blueprint";

export const DRAFT_STORAGE_KEY = "cynbit_blueprint_discovery_draft_v1";
const DRAFT_VERSION = 1;
const DRAFT_TTL_MS = 24 * 60 * 60 * 1000;

/**
 * Only non-sensitive structured selections are persisted when the user
 * explicitly opts in. Free-text fields (industryOther, currentTech,
 * optionalBudgetNote, projectNotes) and all contact details are excluded.
 */
const nonSensitiveDraftPayloadSchema = z.object({
  version: z.literal(DRAFT_VERSION),
  expiresAt: z.number().finite(),
  step: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  selections: z.object({
    entryContext: entryContextSchema.optional(),
    objectives: z.array(z.enum(OBJECTIVE_ID_VALUES)).min(1).max(4),
    industry: z.enum(INDUSTRY_ID_VALUES),
    maturity: z.enum(MATURITY_ID_VALUES),
    adaptive: adaptiveSignalsSchema.default({}),
    teamScale: z.enum(TEAM_SCALE_VALUES),
    timeline: z.enum(TIMELINE_VALUES),
    priority: z.enum(PRIORITY_VALUES),
    clarity: z.enum(CLARITY_VALUES),
  }),
});

export interface SavedDiscoveryDraft {
  step: 1 | 2 | 3;
  selections: Pick<
    DiscoveryInput,
    | "entryContext"
    | "objectives"
    | "industry"
    | "maturity"
    | "adaptive"
    | "teamScale"
    | "timeline"
    | "priority"
    | "clarity"
  >;
  expiresAt: number;
}

export function saveNonSensitiveDraft(
  input: DiscoveryInput,
  step: 1 | 2 | 3,
  nowMs = Date.now()
): void {
  if (typeof window === "undefined") return;
  const payload: z.infer<typeof nonSensitiveDraftPayloadSchema> = {
    version: DRAFT_VERSION,
    expiresAt: nowMs + DRAFT_TTL_MS,
    step,
    selections: {
      entryContext: input.entryContext,
      objectives: input.objectives,
      industry: input.industry,
      maturity: input.maturity,
      adaptive: input.adaptive,
      teamScale: input.teamScale,
      timeline: input.timeline,
      priority: input.priority,
      clarity: input.clarity,
    },
  };
  try {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-mode restriction
  }
}

export function loadNonSensitiveDraft(
  nowMs = Date.now()
): SavedDiscoveryDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = nonSensitiveDraftPayloadSchema.safeParse(JSON.parse(raw));
    if (!parsed.success || parsed.data.expiresAt <= nowMs) {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      return null;
    }
    return {
      step: parsed.data.step,
      selections: parsed.data.selections,
      expiresAt: parsed.data.expiresAt,
    };
  } catch {
    return null;
  }
}

export function clearNonSensitiveDraft(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage restriction
  }
}
