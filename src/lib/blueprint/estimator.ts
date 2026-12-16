import type {
  CurrencyCode,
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
  "tenantease",
  "revio",
  "crm-automation",
]);

/**
 * Determines whether the optional Automation Impact Estimator is meaningful
 * for the user's project rather than forcing it on unrelated projects.
 */
export function isAutomationEstimatorRelevant(
  input: DiscoveryInput,
  primary: RecommendationItem | null
): boolean {
  if (!primary) return false;
  if (input.objectives.some((o) => AUTOMATION_OBJECTIVES.has(o))) {
    return true;
  }
  return AUTOMATION_OFFERINGS.has(primary.id);
}

export const DEFAULT_IMPACT_ESTIMATOR_INPUTS: ImpactEstimatorInputs = {
  employees: 5,
  hoursPerDay: 1.5,
  workingDaysPerMonth: 22,
  hourlyLaborCost: 500,
  assumedReductionPercent: 45,
  currency: "INR",
};

const ESTIMATOR_DISCLAIMER =
  "Illustrative capacity calculation derived strictly from your entered assumptions. Recovered capacity hours do not automatically equal realized cash savings, and ROI is not estimated because implementation and operating costs are not included. Switching currency updates only the unit label without converting your entered hourly rate.";

export function formatCapacityCurrency(
  amount: number,
  currency: CurrencyCode
): string {
  const formatted =
    currency === "INR"
      ? new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(
          amount
        )
      : new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(
          amount
        );
  return currency === "INR" ? `₹${formatted} INR` : `$${formatted} USD`;
}

export function calculateAutomationImpact(
  inputs: ImpactEstimatorInputs
): ImpactEstimatorResult {
  const currency: CurrencyCode = inputs.currency === "USD" ? "USD" : "INR";
  const {
    employees,
    hoursPerDay,
    workingDaysPerMonth,
    hourlyLaborCost,
    assumedReductionPercent,
  } = inputs;

  const invalidResult = (error: string): ImpactEstimatorResult => ({
    valid: false,
    error,
    currency,
    hourlyLaborCost: Number.isFinite(hourlyLaborCost) ? hourlyLaborCost : 0,
    currentMonthlyHours: 0,
    monthlyHoursRecovered: 0,
    annualHoursRecovered: 0,
    remainingMonthlyHours: 0,
    monthlyCapacityValue: 0,
    annualCapacityValue: 0,
    reductionPercent: 0,
    disclaimer: ESTIMATOR_DISCLAIMER,
  });

  if (
    !Number.isFinite(employees) ||
    !Number.isFinite(hoursPerDay) ||
    !Number.isFinite(workingDaysPerMonth) ||
    !Number.isFinite(hourlyLaborCost) ||
    !Number.isFinite(assumedReductionPercent)
  ) {
    return invalidResult("All estimator inputs must be valid numbers.");
  }

  if (employees < 1 || employees > 10000) {
    return invalidResult("Team operators must be between 1 and 10,000.");
  }

  if (hoursPerDay <= 0 || hoursPerDay > 16) {
    return invalidResult(
      "Manual hours per day must be greater than 0 and at most 16."
    );
  }

  if (workingDaysPerMonth < 1 || workingDaysPerMonth > 31) {
    return invalidResult("Working days per month must be between 1 and 31.");
  }

  if (hourlyLaborCost < 0 || hourlyLaborCost > 50000) {
    return invalidResult(
      `Estimated hourly labor cost must be between 0 and 50,000 ${currency}.`
    );
  }

  if (assumedReductionPercent < 5 || assumedReductionPercent > 90) {
    return invalidResult(
      "Assumed workload reduction must be between 5% and 90%."
    );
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
    currency,
    hourlyLaborCost,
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
