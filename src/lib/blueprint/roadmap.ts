import type {
  DiscoveryInput,
  ImplementationRoadmap,
  RecommendationItem,
  RoadmapStage,
  StructuredBlueprint,
} from "@/types/blueprint";

const ROADMAP_DISCLAIMER =
  "Suggested planning sequence only — not an official Cynbit project schedule, fixed duration, or delivery guarantee.";

export function generateImplementationRoadmap(
  input: DiscoveryInput,
  primary: RecommendationItem | null,
  complementary: RecommendationItem[],
  status: StructuredBlueprint["status"]
): ImplementationRoadmap {
  if (status === "insufficient-information" || !primary) {
    return {
      disclaimer: ROADMAP_DISCLAIMER,
      projectTrackSummary: "Exploratory Discovery First",
      stages: [
        {
          stageNumber: 1,
          title: "Requirement Discovery & Validation",
          focus: "Clarify top workflow bottlenecks, current tools, and success criteria.",
          keyTasks: [
            "Audit manual processes consuming the highest weekly staff effort",
            "Inventory existing spreadsheets, SaaS tools, or legacy systems",
            "Decide between adopting a Cynbit SaaS platform or custom engineering",
          ],
          dependencies: ["Stakeholder availability for scoping intake"],
        },
        {
          stageNumber: 2,
          title: "Solution Design & Scope Confirmation",
          focus: "Select target Cynbit service track or product fit before committing build effort.",
          keyTasks: [
            "Confirm conceptual architecture and integration boundaries",
            "Prioritize a focused pilot scope",
          ],
          dependencies: ["Completion of Stage 1 Discovery"],
        },
      ],
    };
  }

  const isSaasProduct = primary.kind === "product";
  const isLegacy =
    primary.id === "legacy-migration" ||
    complementary.some((c) => c.id === "legacy-migration") ||
    input.maturity === "legacy-system";
  const hasCloud =
    primary.id === "cloud-infrastructure" ||
    complementary.some((c) => c.id === "cloud-infrastructure");

  const stages: RoadmapStage[] = [
    {
      stageNumber: 1,
      title: "Requirement Discovery & Validation",
      focus: `Confirm operational scope around ${primary.name} and validate open assumptions.`,
      keyTasks: [
        `Review captured brief (${input.timeline} target preference) with technical leads`,
        isSaasProduct
          ? `Validate fit against ${primary.name} core workflows and any custom gaps`
          : "Audit sample data, APIs, and edge cases in current workflows",
        input.currentTech?.trim()
          ? `Verify connectivity constraints for: ${input.currentTech.trim()}`
          : "Document existing tools and data sources requiring integration",
      ],
      dependencies: ["Stakeholder alignment on initial business objective"],
    },
    {
      stageNumber: 2,
      title: "Solution Design",
      focus: isSaasProduct
        ? `Configure workspace hierarchy, permissions, and onboarding rules for ${primary.name}.`
        : "Finalize system architecture, data contracts, and security boundaries.",
      keyTasks: [
        "Confirm conceptual component flow and human-review/escalation checkpoints",
        hasCloud
          ? "Define AWS or Azure environment topology and zero-trust access policies"
          : "Define role permissions, error handling, and validation rules",
        isLegacy
          ? "Establish phased cutover plan so legacy workflows remain safe during migration"
          : "Approve focused pilot milestones before full build",
      ],
      dependencies: ["Stage 1 validated scope & open questions resolved"],
    },
    {
      stageNumber: 3,
      title: isSaasProduct
        ? "Product Configuration & Customization"
        : "Core Implementation & Workflow Build",
      focus: isSaasProduct
        ? `Provision ${primary.name} environment, import initial records, and configure automation rules.`
        : `Build ${primary.name} modules${complementary[0] ? ` alongside ${complementary[0].name}` : ""}.`,
      keyTasks: isSaasProduct
        ? [
            `Configure ${primary.name} modules matched to your selected operational scope`,
            "Run guided data import or platform source sync in staging",
            ...(complementary.length > 0
              ? [`Implement supporting integration via ${complementary[0]!.name}`]
              : []),
          ]
        : [
            `Implement primary ${primary.name} workflows with modular TypeScript/API boundaries`,
            isLegacy
              ? "Migrate targeted legacy slices behind compatibility adapters"
              : "Connect intake, processing, and persistence layers",
          ],
      dependencies: ["Stage 2 approved architecture & environment access"],
    },
    {
      stageNumber: 4,
      title: "Integration & Quality Verification",
      focus: "Verify end-to-end reliability, edge-case behavior, and user readiness.",
      keyTasks: [
        "Validate outputs against representative real-world scenarios and edge cases",
        "Verify access controls, error recovery, and fallback/escalation behavior",
        "Complete user acceptance walkthrough with operational staff",
      ],
      dependencies: ["Stage 3 staging build and test dataset"],
    },
    {
      stageNumber: 5,
      title: "Rollout & Handover",
      focus: "Launch controlled production rollout with clear operational documentation.",
      keyTasks: [
        "Execute staged rollout and verify post-launch monitoring",
        "Deliver team runbooks, admin walkthroughs, and ongoing evolution backlog",
      ],
      dependencies: ["Stage 4 UAT sign-off"],
    },
  ];

  return {
    disclaimer: ROADMAP_DISCLAIMER,
    projectTrackSummary: `${primary.name} (${primary.categoryLabel})`,
    stages,
  };
}
