export type ServiceTrackId =
  | "ai-automation"
  | "custom-it"
  | "growth-engineering";

export type ServiceId =
  | "autonomous-agents"
  | "llm-automation"
  | "ai-voice-agents"
  | "ai-stack-integration"
  | "full-stack-dev"
  | "backend-systems"
  | "cloud-infrastructure"
  | "legacy-migration"
  | "technical-seo"
  | "crm-automation"
  | "funnel-optimization"
  | "performance-ads";

export type ProductId = "cynbit-studio" | "tenantease" | "revio";

export type BlueprintMode = "guided" | "quick";

export interface CynbitService {
  id: ServiceId;
  name: string;
  track: ServiceTrackId;
  trackLabel: string;
  summary: string;
  idealFor: string[];
  verifiedSourcePath: "/services";
}

export interface CynbitProduct {
  id: ProductId;
  name: string;
  tagline: string;
  categoryLabel: string;
  accentHex: string;
  summary: string;
  keyCapabilities: string[];
  verifiedSourcePath: "/products";
}

export type BusinessObjectiveId =
  | "lead-automation"
  | "document-processing"
  | "voice-support"
  | "embed-ai"
  | "build-platform"
  | "scale-cloud"
  | "modernize-legacy"
  | "property-operations"
  | "reputation-management"
  | "career-skill-platform"
  | "search-conversion"
  | "unsure";

export type IndustryId =
  | "saas-technology"
  | "real-estate-property"
  | "hospitality-retail-multilocation"
  | "education-edtech"
  | "fintech-financial"
  | "healthcare"
  | "professional-services"
  | "logistics-operations"
  | "other"
  | "not-sure";

export type MaturityId =
  | "idea-early"
  | "manual-spreadsheets"
  | "growing-saas-stack"
  | "legacy-system"
  | "not-sure";

export type InquiryChannelId =
  | "web-chat"
  | "email-forms"
  | "phone-voice"
  | "whatsapp-crm"
  | "not-sure";

export type RepetitiveVolumeId =
  | "high-repetitive"
  | "moderate"
  | "human-handoff-critical"
  | "not-sure";

export type WorkflowBottleneckId =
  | "pdfs-invoices-forms"
  | "internal-knowledge-search"
  | "tool-to-tool-sync"
  | "product-ai-feature"
  | "not-sure";

export type ExistingWorkspaceToolId =
  | "spreadsheets-email"
  | "crm-erp-api"
  | "custom-saas"
  | "not-sure";

export type PlatformSurfaceId =
  | "web-portal"
  | "web-and-mobile"
  | "api-backend-only"
  | "monolith-modernization"
  | "not-sure";

export type InfraStateId =
  | "greenfield-aws-azure"
  | "existing-aws-azure"
  | "on-prem-or-legacy"
  | "needs-security-hardening"
  | "not-sure";

export type PropertyScopeId =
  | "multi-unit-rent-tracking"
  | "tenant-onboarding-audits"
  | "custom-property-portal"
  | "not-sure";

export type ReputationScopeId =
  | "multi-branch-sync"
  | "ai-response-and-crisis"
  | "single-brand-feedback"
  | "not-sure";

export type LearningScopeId =
  | "adaptive-coding-assessments"
  | "employability-career-suite"
  | "custom-edtech-build"
  | "not-sure";

export type GrowthFocusId =
  | "organic-technical-seo"
  | "funnel-conversion-ux"
  | "paid-acquisition-crm"
  | "not-sure";

export type PrimaryPainAreaId =
  | "too-much-manual-work"
  | "customer-response-delays"
  | "software-scalability-limits"
  | "industry-operations-tool"
  | "not-sure";

export type TeamScaleId = "1-10" | "11-50" | "51-200" | "200+" | "not-sure";

export type TimelineHorizonId =
  | "exploratory"
  | "1-2-months"
  | "3-6-months"
  | "flexible-unsure";

export type ProjectPriorityId =
  | "speed-to-pilot"
  | "reliability-security"
  | "eliminate-manual-work"
  | "product-over-custom"
  | "balanced-unsure";

export type ClarityLevelId =
  | "clear-scope"
  | "goal-known-need-options"
  | "early-idea";

export interface EntryContext {
  kind: "service" | "product" | "track";
  id: ServiceId | ProductId | ServiceTrackId;
  label: string;
}

export interface ParsedUrlContext {
  mode: BlueprintMode;
  entryContext?: EntryContext;
  warnings: string[];
}

export interface AdaptiveSignals {
  inquiryChannels?: InquiryChannelId[];
  repetitiveVolume?: RepetitiveVolumeId;
  workflowBottleneck?: WorkflowBottleneckId;
  existingWorkspaceTools?: ExistingWorkspaceToolId;
  platformSurface?: PlatformSurfaceId;
  infraState?: InfraStateId;
  propertyScope?: PropertyScopeId;
  reputationScope?: ReputationScopeId;
  learningScope?: LearningScopeId;
  growthFocus?: GrowthFocusId;
  primaryPainArea?: PrimaryPainAreaId;
}

export interface DiscoveryInput {
  entryContext?: EntryContext;
  objectives: BusinessObjectiveId[];
  industry: IndustryId;
  industryOther?: string;
  maturity: MaturityId;
  adaptive: AdaptiveSignals;
  teamScale: TeamScaleId;
  timeline: TimelineHorizonId;
  priority: ProjectPriorityId;
  clarity: ClarityLevelId;
  currentTech?: string;
  optionalBudgetNote?: string;
  projectNotes?: string;
}

export type RecommendationTier = "primary" | "supporting" | "exploratory";

export interface RecommendationItem {
  kind: "service" | "product";
  id: ServiceId | ProductId;
  name: string;
  categoryLabel: string;
  score: number;
  tier: RecommendationTier;
  reasoning: string;
  matchedFactors: string[];
  suggestedScopeItems: string[];
}

export type RequirementFieldStatus = "answered" | "unknown" | "unanswered";

export interface RequirementSummaryItem {
  id: string;
  label: string;
  value: string;
  status: RequirementFieldStatus;
  editStep: 1 | 2 | 3;
}

export interface RequirementCompletenessSummary {
  answeredCount: number;
  explicitlyUnknownCount: number;
  unansweredCount: number;
  totalRelevantCount: number;
  completenessPercent: number;
  completenessLabel: string;
  disclaimer: string;
  items: RequirementSummaryItem[];
  missingOrUnknownHighlights: string[];
}

export interface ArchitectureNode {
  id: string;
  title: string;
  stageLabel: string;
  role: string;
  purpose: string;
  relevantRequirement: string;
  dependencies: string[];
  assumptions: string[];
  conditionalReason?: string;
}

export interface ConceptualArchitecture {
  isReady: boolean;
  label: string;
  solutionFamily: string;
  title: string;
  summary: string;
  unavailableReason?: string;
  nodes: ArchitectureNode[];
  linearFlowSummary: string;
}

export interface RoadmapStage {
  stageNumber: number;
  title: string;
  focus: string;
  keyTasks: string[];
  dependencies: string[];
}

export interface ImplementationRoadmap {
  disclaimer: string;
  projectTrackSummary: string;
  stages: RoadmapStage[];
}

export type CurrencyCode = "INR" | "USD";

export interface ImpactEstimatorInputs {
  employees: number;
  hoursPerDay: number;
  workingDaysPerMonth: number;
  hourlyLaborCost: number;
  assumedReductionPercent: number;
  currency?: CurrencyCode;
}

export interface ImpactEstimatorResult {
  valid: boolean;
  error?: string;
  currency: CurrencyCode;
  hourlyLaborCost: number;
  currentMonthlyHours: number;
  monthlyHoursRecovered: number;
  annualHoursRecovered: number;
  remainingMonthlyHours: number;
  monthlyCapacityValue: number;
  annualCapacityValue: number;
  reductionPercent: number;
  disclaimer: string;
}

export interface StructuredBlueprint {
  status: "ready" | "insufficient-information";
  generatedAtIso: string;
  prototypeDisclaimer: string;
  scoreExplanationNote: string;
  clarityAssessment: "clear" | "guided" | "exploratory";
  businessObjectiveSummary: string;
  primaryRecommendation: RecommendationItem | null;
  complementaryRecommendations: RecommendationItem[];
  productMatches: RecommendationItem[];
  suggestedScope: string[];
  capturedRequirements: Array<{ label: string; value: string }>;
  assumptionsAndUnknowns: string[];
  openQuestions: string[];
  suggestedDeliveryPhases: string[];
  recommendedNextSteps: string[];
  architecture: ConceptualArchitecture;
  roadmap: ImplementationRoadmap;
  impactEstimatorRelevant: boolean;
}

export interface DemoInquiryInput {
  mode: "guided-discovery" | "quick-inquiry";
  fullName: string;
  email: string;
  company?: string;
  industry?: string;
  message?: string;
  entryContext?: EntryContext;
  selectedRecommendations?: string[];
  blueprintSummary?: string;
}

export interface DemoInquiryReceipt {
  demoMode: true;
  transmittedToCynbit: false;
  storedInDatabase: false;
  referenceId: string;
  receivedAtIso: string;
  mode: "guided-discovery" | "quick-inquiry";
  notice: string;
  payloadSummary: {
    contactName: string;
    company?: string;
    industry?: string;
    originatingContext?: string;
    selectedOfferings: string[];
    messagePreview: string;
  };
}

export interface DemoScenarioPreset {
  id: string;
  title: string;
  badge: string;
  summary: string;
  input: DiscoveryInput;
}
