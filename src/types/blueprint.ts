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
}

export interface StructuredBlueprint {
  generatedAtIso: string;
  prototypeDisclaimer: string;
  executiveSummary: string;
  clarityAssessment: "clear" | "guided" | "exploratory";
  primaryRecommendations: RecommendationItem[];
  productMatches: RecommendationItem[];
  suggestedDeliveryPhases: string[];
  openQuestions: string[];
  cautionNotes: string[];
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
    selectedServices: string[];
    selectedProducts: string[];
    notePreview: string;
  };
}
