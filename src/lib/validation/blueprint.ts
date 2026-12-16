import { z } from "zod";
import {
  getProductById,
  getServiceById,
  SERVICE_TRACK_LABELS,
} from "@/data/catalog";
import type {
  AdaptiveSignals,
  BlueprintMode,
  BusinessObjectiveId,
  DiscoveryInput,
  EntryContext,
  IndustryId,
  MaturityId,
  ParsedUrlContext,
  ProductId,
  ServiceId,
  ServiceTrackId,
} from "@/types/blueprint";

export const SERVICE_ID_VALUES = [
  "autonomous-agents",
  "llm-automation",
  "ai-voice-agents",
  "ai-stack-integration",
  "full-stack-dev",
  "backend-systems",
  "cloud-infrastructure",
  "legacy-migration",
  "technical-seo",
  "crm-automation",
  "funnel-optimization",
  "performance-ads",
] as const satisfies readonly ServiceId[];

export const PRODUCT_ID_VALUES = [
  "cynbit-studio",
  "tenantease",
  "revio",
] as const satisfies readonly ProductId[];

export const TRACK_ID_VALUES = [
  "ai-automation",
  "custom-it",
  "growth-engineering",
] as const satisfies readonly ServiceTrackId[];

export const OBJECTIVE_ID_VALUES = [
  "lead-automation",
  "document-processing",
  "voice-support",
  "embed-ai",
  "build-platform",
  "scale-cloud",
  "modernize-legacy",
  "property-operations",
  "reputation-management",
  "career-skill-platform",
  "search-conversion",
  "unsure",
] as const;

export const INDUSTRY_ID_VALUES = [
  "saas-technology",
  "real-estate-property",
  "hospitality-retail-multilocation",
  "education-edtech",
  "fintech-financial",
  "healthcare",
  "professional-services",
  "logistics-operations",
  "other",
  "not-sure",
] as const;

export const MATURITY_ID_VALUES = [
  "idea-early",
  "manual-spreadsheets",
  "growing-saas-stack",
  "legacy-system",
  "not-sure",
] as const;

export const INQUIRY_CHANNEL_VALUES = [
  "web-chat",
  "email-forms",
  "phone-voice",
  "whatsapp-crm",
  "not-sure",
] as const;

export const REPETITIVE_VOLUME_VALUES = [
  "high-repetitive",
  "moderate",
  "human-handoff-critical",
  "not-sure",
] as const;

export const WORKFLOW_BOTTLENECK_VALUES = [
  "pdfs-invoices-forms",
  "internal-knowledge-search",
  "tool-to-tool-sync",
  "product-ai-feature",
  "not-sure",
] as const;

export const WORKSPACE_TOOL_VALUES = [
  "spreadsheets-email",
  "crm-erp-api",
  "custom-saas",
  "not-sure",
] as const;

export const PLATFORM_SURFACE_VALUES = [
  "web-portal",
  "web-and-mobile",
  "api-backend-only",
  "monolith-modernization",
  "not-sure",
] as const;

export const INFRA_STATE_VALUES = [
  "greenfield-aws-azure",
  "existing-aws-azure",
  "on-prem-or-legacy",
  "needs-security-hardening",
  "not-sure",
] as const;

export const PROPERTY_SCOPE_VALUES = [
  "multi-unit-rent-tracking",
  "tenant-onboarding-audits",
  "custom-property-portal",
  "not-sure",
] as const;

export const REPUTATION_SCOPE_VALUES = [
  "multi-branch-sync",
  "ai-response-and-crisis",
  "single-brand-feedback",
  "not-sure",
] as const;

export const LEARNING_SCOPE_VALUES = [
  "adaptive-coding-assessments",
  "employability-career-suite",
  "custom-edtech-build",
  "not-sure",
] as const;

export const GROWTH_FOCUS_VALUES = [
  "organic-technical-seo",
  "funnel-conversion-ux",
  "paid-acquisition-crm",
  "not-sure",
] as const;

export const PRIMARY_PAIN_AREA_VALUES = [
  "too-much-manual-work",
  "customer-response-delays",
  "software-scalability-limits",
  "industry-operations-tool",
  "not-sure",
] as const;

export const TEAM_SCALE_VALUES = [
  "1-10",
  "11-50",
  "51-200",
  "200+",
  "not-sure",
] as const;

export const TIMELINE_VALUES = [
  "exploratory",
  "1-2-months",
  "3-6-months",
  "flexible-unsure",
] as const;

export const PRIORITY_VALUES = [
  "speed-to-pilot",
  "reliability-security",
  "eliminate-manual-work",
  "product-over-custom",
  "balanced-unsure",
] as const;

export const CLARITY_VALUES = [
  "clear-scope",
  "goal-known-need-options",
  "early-idea",
] as const;

export const entryContextSchema = z
  .object({
    kind: z.enum(["service", "product", "track"]),
    id: z.string().trim().min(1).max(60),
    label: z.string().trim().min(1).max(100),
  })
  .superRefine((value, ctx) => {
    if (value.kind === "service") {
      if (!(SERVICE_ID_VALUES as readonly string[]).includes(value.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["id"],
          message: `Unknown service ID "${value.id}".`,
        });
      }
      return;
    }

    if (value.kind === "product") {
      if (!(PRODUCT_ID_VALUES as readonly string[]).includes(value.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["id"],
          message: `Unknown product ID "${value.id}".`,
        });
      }
      return;
    }

    if (!(TRACK_ID_VALUES as readonly string[]).includes(value.id)) {
      ctx.addIssue({
        code: "custom",
        path: ["id"],
        message: `Unknown service track ID "${value.id}".`,
      });
    }
  })
  .transform((value): EntryContext => {
    return value as EntryContext;
  });

export const adaptiveSignalsSchema = z.object({
  inquiryChannels: z.array(z.enum(INQUIRY_CHANNEL_VALUES)).max(5).optional(),
  repetitiveVolume: z.enum(REPETITIVE_VOLUME_VALUES).optional(),
  workflowBottleneck: z.enum(WORKFLOW_BOTTLENECK_VALUES).optional(),
  existingWorkspaceTools: z.enum(WORKSPACE_TOOL_VALUES).optional(),
  platformSurface: z.enum(PLATFORM_SURFACE_VALUES).optional(),
  infraState: z.enum(INFRA_STATE_VALUES).optional(),
  propertyScope: z.enum(PROPERTY_SCOPE_VALUES).optional(),
  reputationScope: z.enum(REPUTATION_SCOPE_VALUES).optional(),
  learningScope: z.enum(LEARNING_SCOPE_VALUES).optional(),
  growthFocus: z.enum(GROWTH_FOCUS_VALUES).optional(),
  primaryPainArea: z.enum(PRIMARY_PAIN_AREA_VALUES).optional(),
});

export const discoveryInputSchema = z.object({
  entryContext: entryContextSchema.optional(),
  objectives: z
    .array(z.enum(OBJECTIVE_ID_VALUES))
    .min(1, "Select at least one business objective or 'Not sure yet'.")
    .max(4, "Select up to 4 primary objectives to keep scope focused."),
  industry: z.enum(INDUSTRY_ID_VALUES),
  industryOther: z
    .string()
    .trim()
    .max(80, "Custom industry must be 80 characters or fewer.")
    .optional(),
  maturity: z.enum(MATURITY_ID_VALUES),
  adaptive: adaptiveSignalsSchema.default({}),
  teamScale: z.enum(TEAM_SCALE_VALUES),
  timeline: z.enum(TIMELINE_VALUES),
  priority: z.enum(PRIORITY_VALUES),
  clarity: z.enum(CLARITY_VALUES),
  currentTech: z
    .string()
    .trim()
    .max(180, "Current technology context must be 180 characters or fewer.")
    .optional(),
  optionalBudgetNote: z
    .string()
    .trim()
    .max(100, "Optional budget note must be 100 characters or fewer.")
    .optional(),
  projectNotes: z
    .string()
    .trim()
    .max(1200, "Project notes must be 1200 characters or fewer.")
    .optional(),
});

export const demoInquirySchema = z
  .object({
    mode: z.enum(["guided-discovery", "quick-inquiry"]),
    fullName: z
      .string()
      .trim()
      .min(2, "Please enter a name (at least 2 characters).")
      .max(100, "Name must be 100 characters or fewer."),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email format (fictional email encouraged).")
      .max(160, "Email must be 160 characters or fewer."),
    company: z
      .string()
      .trim()
      .max(120, "Company name must be 120 characters or fewer.")
      .optional(),
    industry: z
      .string()
      .trim()
      .max(80, "Industry must be 80 characters or fewer.")
      .optional(),
    message: z
      .string()
      .trim()
      .max(2000, "Message must be 2000 characters or fewer.")
      .optional(),
    entryContext: entryContextSchema.optional(),
    selectedRecommendations: z
      .array(z.string().trim().min(1).max(80))
      .max(8)
      .optional(),
    blueprintSummary: z.string().trim().max(800).optional(),
  })
  .superRefine((value, ctx) => {
    if (value.mode === "quick-inquiry") {
      const msg = value.message?.trim() ?? "";
      if (msg.length < 10) {
        ctx.addIssue({
          code: "custom",
          path: ["message"],
          message:
            "Please share a brief project message (at least 10 characters).",
        });
      }
    }
  });

export interface FormattedValidationError {
  error: string;
  fieldErrors: Record<string, string[]>;
  formErrors: string[];
}

export function formatZodValidationError(
  error: z.ZodError,
  summary = "Validation failed. Please review the highlighted fields."
): FormattedValidationError {
  const fieldErrors: Record<string, string[]> = {};
  const formErrors: string[] = [];

  for (const issue of error.issues) {
    if (issue.path.length === 0) {
      formErrors.push(issue.message);
      continue;
    }
    const key = issue.path.join(".");
    if (!fieldErrors[key]) {
      fieldErrors[key] = [];
    }
    fieldErrors[key].push(issue.message);
  }

  return {
    error: summary,
    fieldErrors,
    formErrors,
  };
}

export type AdaptiveGroupId =
  | "support-leads"
  | "documents-ai"
  | "platform-cloud"
  | "property"
  | "reputation"
  | "learning"
  | "growth"
  | "exploratory";

export function getActiveAdaptiveGroups(params: {
  objectives: readonly BusinessObjectiveId[];
  industry: IndustryId;
  maturity: MaturityId;
  entryContext?: EntryContext;
}): AdaptiveGroupId[] {
  const { objectives, industry, maturity, entryContext } = params;
  const groups = new Set<AdaptiveGroupId>();

  const hasObjective = (id: BusinessObjectiveId) => objectives.includes(id);

  if (
    hasObjective("lead-automation") ||
    hasObjective("voice-support") ||
    entryContext?.id === "autonomous-agents" ||
    entryContext?.id === "ai-voice-agents" ||
    entryContext?.id === "crm-automation"
  ) {
    groups.add("support-leads");
  }

  if (
    hasObjective("document-processing") ||
    hasObjective("embed-ai") ||
    entryContext?.id === "llm-automation" ||
    entryContext?.id === "ai-stack-integration"
  ) {
    groups.add("documents-ai");
  }

  if (
    hasObjective("build-platform") ||
    hasObjective("scale-cloud") ||
    hasObjective("modernize-legacy") ||
    maturity === "legacy-system" ||
    entryContext?.id === "full-stack-dev" ||
    entryContext?.id === "backend-systems" ||
    entryContext?.id === "cloud-infrastructure" ||
    entryContext?.id === "legacy-migration" ||
    entryContext?.id === "custom-it"
  ) {
    groups.add("platform-cloud");
  }

  if (
    hasObjective("property-operations") ||
    industry === "real-estate-property" ||
    entryContext?.id === "tenantease"
  ) {
    groups.add("property");
  }

  if (
    hasObjective("reputation-management") ||
    entryContext?.id === "revio"
  ) {
    groups.add("reputation");
  }

  if (
    hasObjective("career-skill-platform") ||
    industry === "education-edtech" ||
    entryContext?.id === "cynbit-studio"
  ) {
    groups.add("learning");
  }

  if (
    hasObjective("search-conversion") ||
    entryContext?.id === "growth-engineering" ||
    entryContext?.id === "technical-seo" ||
    entryContext?.id === "funnel-optimization" ||
    entryContext?.id === "performance-ads"
  ) {
    groups.add("growth");
  }

  if (
    groups.size === 0 ||
    (objectives.length === 1 && objectives[0] === "unsure")
  ) {
    if (groups.size === 0) {
      groups.add("exploratory");
    }
  }

  return Array.from(groups);
}

/**
 * Clears incompatible Step 2 adaptive fields whenever objectives, industry,
 * maturity, or originating context change.
 */
export function pruneAdaptiveSignals(
  adaptive: AdaptiveSignals,
  activeGroups: readonly AdaptiveGroupId[]
): AdaptiveSignals {
  const has = (group: AdaptiveGroupId) => activeGroups.includes(group);

  return {
    ...(has("support-leads")
      ? {
          inquiryChannels: adaptive.inquiryChannels,
          repetitiveVolume: adaptive.repetitiveVolume,
        }
      : {}),
    ...(has("documents-ai")
      ? {
          workflowBottleneck: adaptive.workflowBottleneck,
          existingWorkspaceTools: adaptive.existingWorkspaceTools,
        }
      : {}),
    ...(has("platform-cloud")
      ? {
          platformSurface: adaptive.platformSurface,
          infraState: adaptive.infraState,
        }
      : {}),
    ...(has("property") ? { propertyScope: adaptive.propertyScope } : {}),
    ...(has("reputation") ? { reputationScope: adaptive.reputationScope } : {}),
    ...(has("learning") ? { learningScope: adaptive.learningScope } : {}),
    ...(has("growth") ? { growthFocus: adaptive.growthFocus } : {}),
    ...(has("exploratory")
      ? { primaryPainArea: adaptive.primaryPainArea }
      : {}),
  };
}

function readSingleQueryParam(
  raw: string | string[] | undefined,
  paramName: string,
  warnings: string[]
): string | undefined {
  if (raw === undefined) return undefined;
  if (Array.isArray(raw)) {
    if (raw.length > 1) {
      warnings.push(
        `Multiple "${paramName}" query values were supplied; using the first value.`
      );
    }
    return raw[0]?.trim() || undefined;
  }
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

/**
 * Parses URL query parameters (?service=..., ?product=..., ?track=..., ?mode=...)
 * defensively without throwing on malformed, unknown, or conflicting parameters.
 */
export function parseBlueprintSearchParams(
  rawParams: Record<string, string | string[] | undefined>
): ParsedUrlContext {
  const warnings: string[] = [];

  const rawMode = readSingleQueryParam(rawParams.mode, "mode", warnings);
  let mode: BlueprintMode = "guided";
  if (rawMode !== undefined) {
    if (rawMode === "quick" || rawMode === "guided") {
      mode = rawMode;
    } else {
      warnings.push(
        `Unrecognized mode "${rawMode}" was ignored; defaulting to Guided Discovery.`
      );
    }
  }

  const rawService = readSingleQueryParam(
    rawParams.service,
    "service",
    warnings
  );
  const rawProduct = readSingleQueryParam(
    rawParams.product,
    "product",
    warnings
  );
  const rawTrack = readSingleQueryParam(rawParams.track, "track", warnings);

  const validService =
    rawService && (SERVICE_ID_VALUES as readonly string[]).includes(rawService)
      ? getServiceById(rawService as ServiceId)
      : undefined;

  if (rawService && !validService) {
    warnings.push(
      `Unknown service parameter "${rawService}" was ignored.`
    );
  }

  const validProduct =
    rawProduct && (PRODUCT_ID_VALUES as readonly string[]).includes(rawProduct)
      ? getProductById(rawProduct as ProductId)
      : undefined;

  if (rawProduct && !validProduct) {
    warnings.push(
      `Unknown product parameter "${rawProduct}" was ignored.`
    );
  }

  const validTrack =
    rawTrack && (TRACK_ID_VALUES as readonly string[]).includes(rawTrack)
      ? (rawTrack as ServiceTrackId)
      : undefined;

  if (rawTrack && !validTrack) {
    warnings.push(`Unknown track parameter "${rawTrack}" was ignored.`);
  }

  let entryContext: EntryContext | undefined;

  if (validService) {
    entryContext = {
      kind: "service",
      id: validService.id,
      label: validService.name,
    };
    if (validProduct) {
      warnings.push(
        `Both service ("${validService.name}") and product ("${validProduct.name}") parameters were provided; prioritizing "${validService.name}" as your starting preference.`
      );
    }
    if (validTrack && validService.track !== validTrack) {
      warnings.push(
        `Track parameter "${validTrack}" conflicts with service "${validService.name}"; using "${validService.name}".`
      );
    }
  } else if (validProduct) {
    entryContext = {
      kind: "product",
      id: validProduct.id,
      label: validProduct.name,
    };
    if (validTrack) {
      warnings.push(
        `Both product ("${validProduct.name}") and track ("${validTrack}") parameters were provided; prioritizing "${validProduct.name}".`
      );
    }
  } else if (validTrack) {
    entryContext = {
      kind: "track",
      id: validTrack,
      label: SERVICE_TRACK_LABELS[validTrack],
    };
  }

  return {
    mode,
    entryContext,
    warnings,
  };
}

export function createInitialDiscoveryInput(
  entryContext?: EntryContext
): DiscoveryInput {
  let objectives: BusinessObjectiveId[] = ["unsure"];
  let industry: IndustryId = "not-sure";
  let maturity: MaturityId = "not-sure";

  if (entryContext) {
    if (entryContext.kind === "product") {
      if (entryContext.id === "tenantease") {
        objectives = ["property-operations"];
        industry = "real-estate-property";
        maturity = "manual-spreadsheets";
      } else if (entryContext.id === "revio") {
        objectives = ["reputation-management"];
        industry = "hospitality-retail-multilocation";
        maturity = "growing-saas-stack";
      } else if (entryContext.id === "cynbit-studio") {
        objectives = ["career-skill-platform"];
        industry = "education-edtech";
      }
    } else if (entryContext.kind === "service") {
      switch (entryContext.id) {
        case "autonomous-agents":
          objectives = ["lead-automation"];
          break;
        case "llm-automation":
          objectives = ["document-processing"];
          break;
        case "ai-voice-agents":
          objectives = ["voice-support"];
          break;
        case "ai-stack-integration":
          objectives = ["embed-ai"];
          maturity = "growing-saas-stack";
          break;
        case "full-stack-dev":
          objectives = ["build-platform"];
          break;
        case "backend-systems":
        case "cloud-infrastructure":
          objectives = ["scale-cloud"];
          break;
        case "legacy-migration":
          objectives = ["modernize-legacy"];
          maturity = "legacy-system";
          break;
        case "technical-seo":
        case "crm-automation":
        case "funnel-optimization":
        case "performance-ads":
          objectives = ["search-conversion"];
          break;
      }
    } else if (entryContext.kind === "track") {
      if (entryContext.id === "ai-automation") {
        objectives = ["lead-automation"];
      } else if (entryContext.id === "custom-it") {
        objectives = ["build-platform"];
      } else {
        objectives = ["search-conversion"];
      }
    }
  }

  return {
    entryContext,
    objectives,
    industry,
    maturity,
    adaptive: {},
    teamScale: "not-sure",
    timeline: "flexible-unsure",
    priority: "balanced-unsure",
    clarity: entryContext ? "goal-known-need-options" : "early-idea",
  };
}
