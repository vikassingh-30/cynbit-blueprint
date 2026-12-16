import type {
  DiscoveryInput,
  ImpactEstimatorInputs,
  ImpactEstimatorResult,
  RecommendationItem,
} from "@/types/blueprint";

const AUTOMATION_OBJECTIVES = new Set([
  "lead-automation",
  "document-processing",
  "voice-support",
  "embed-ai",
  "property-operations",
  "reputation-management",
]);

const AUTOMATION_OFFERINGS = new Set([
  "autonomous-agents",
  "llm-automation",
  "ai-voice-agents",
  "ai-stack-integration",
  "crm-automation",
  "tenantease",
  "revio",
]);

/**
 * Determines whether the optional Automation Impact Estimator is meaningful
 * for the user's project rather than forcing it on unrelated projects.
 */
export function isAutomationEstimatorRelevant(
  input: DiscoveryInput,
  primary: RecommendationItem | null,
  complementary: RecommendationItem[]
): boolean {
  if (!primary) return false;
  if (input.objectives.some((o) => AUTOMATION_OBJECTIVES.has(o))) {
    return true;
  }
  if (AUTOMATION_OFFERINGS.has(primary.id)) {
    return true;
  }
  return complementary.some((c) => AUTOMATION_OFFERINGS.has(c.id));
}

export const DEFAULT_IMPACT_ESTIMATOR_INPUTS: ImpactEstimatorInputs = {
  employees: 5,
  hoursPerDay: 1.5,
  workingDaysPerMonth: 22,
  hourlyLaborCost: 25,
  assumedReductionPercent: 45,
};

const ESTIMATOR_DISCLAIMER =
  "Illustrative capacity calculation derived strictly from your entered assumptions. Recovered capacity hours do not automatically equal realized cash savings, and ROI is not estimated because implementation and operating costs are not included.";

export function calculateAutomationImpact(
  inputs: ImpactEstimatorInputs
): ImpactEstimatorResult {
  const {
    employees,
    hoursPerDay,
    workingDaysPerMonth,
    hourlyLaborCost,
    assumedReductionPercent,
  } = inputs;

  if (
    !Number.isFinite(employees) ||
    !Number.isFinite(hoursPerDay) ||
    !Number.isFinite(workingDaysPerMonth) ||
    !Number.isFinite(hourlyLaborCost) ||
    !Number.isFinite(assumedReductionPercent)
  ) {
    return {
      valid: false,
      error: "All estimator inputs must be valid numbers.",
      currentMonthlyHours: 0,
      monthlyHoursRecovered: 0,
      annualHoursRecovered: 0,
      remainingMonthlyHours: 0,
      monthlyCapacityValue: 0,
      annualCapacityValue: 0,
      reductionPercent: 0,
      disclaimer: ESTIMATOR_DISCLAIMER,
    };
  }

  if (employees < 1 || employees > 10000) {
    return {
      valid: false,
      error: "Team operators must be between 1 and 10,000.",
      currentMonthlyHours: 0,
      monthlyHoursRecovered: 0,
      annualHoursRecovered: 0,
      remainingMonthlyHours: 0,
      monthlyCapacityValue: 0,
      annualCapacityValue: 0,
      reductionPercent: 0,
      disclaimer: ESTIMATOR_DISCLAIMER,
    };
  }

  if (hoursPerDay <= 0 || hoursPerDay > 16) {
    return {
      valid: false,
      error: "Manual hours per day must be greater than 0 and at most 16.",
      currentMonthlyHours: 0,
      monthlyHoursRecovered: 0,
      annualHoursRecovered: 0,
      remainingMonthlyHours: 0,
      monthlyCapacityValue: 0,
      annualCapacityValue: 0,
      reductionPercent: 0,
      disclaimer: ESTIMATOR_DISCLAIMER,
    };
  }

  if (workingDaysPerMonth < 1 || workingDaysPerMonth > 31) {
    return {
      valid: false,
      error: "Working days per month must be between 1 and 31.",
      currentMonthlyHours: 0,
      monthlyHoursRecovered: 0,
      annualHoursRecovered: 0,
      remainingMonthlyHours: 0,
      monthlyCapacityValue: 0,
      annualCapacityValue: 0,
      reductionPercent: 0,
      disclaimer: ESTIMATOR_DISCLAIMER,
    };
  }

  if (hourlyLaborCost < 0 || hourlyLaborCost > 1000) {
    return {
      valid: false,
      error: "Estimated hourly labor cost must be between 0 and 1,000.",
      currentMonthlyHours: 0,
      monthlyHoursRecovered: 0,
      annualHoursRecovered: 0,
      remainingMonthlyHours: 0,
      monthlyCapacityValue: 0,
      annualCapacityValue: 0,
      reductionPercent: 0,
      disclaimer: ESTIMATOR_DISCLAIMER,
    };
  }

  if (assumedReductionPercent < 5 || assumedReductionPercent > 90) {
    return {
      valid: false,
      error: "Assumed workload reduction must be between 5% and 90%.",
      currentMonthlyHours: 0,
      monthlyHoursRecovered: 0,
      annualHoursRecovered: 0,
      remainingMonthlyHours: 0,
      monthlyCapacityValue: 0,
      annualCapacityValue: 0,
      reductionPercent: 0,
      disclaimer: ESTIMATOR_DISCLAIMER,
    };
  }

  const round1 = (n: number) => Math.round(n * 10) / 10;
  const round2 = (n: number) => Math.round(n * 100) / 100;

  const currentMonthlyHours = round1(
    employees * hoursPerDay * workingDaysPerMonth
  );
  const monthlyHoursRecovered = round1(
    currentMonthlyHours * (assumedReductionPercent / 100)
  );
  const remainingMonthlyHours = round1(
    Math.max(0, currentMonthlyHours - monthlyHoursRecovered)
  );
  const annualHoursRecovered = round1(monthlyHoursRecovered * 12);
  const monthlyCapacityValue = round2(monthlyHoursRecovered * hourlyLaborCost);
  const annualCapacityValue = round2(annualHoursRecovered * hourlyLaborCost);

  return {
    valid: true,
    currentMonthlyHours,
    monthlyHoursRecovered,
    annualHoursRecovered,
    remainingMonthlyHours,
    monthlyCapacityValue,
    annualCapacityValue,
    reductionPercent: assumedReductionPercent,
    disclaimer: ESTIMATOR_DISCLAIMER,
  };
}
