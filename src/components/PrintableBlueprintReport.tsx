import { formatCapacityCurrency } from "@/lib/blueprint/estimator";
import type {
  ImpactEstimatorResult,
  StructuredBlueprint,
} from "@/types/blueprint";

interface PrintableBlueprintReportProps {
  blueprint: StructuredBlueprint | null;
  isStale: boolean;
  impactEstimate?: ImpactEstimatorResult | null;
}

export function PrintableBlueprintReport({
  blueprint,
  isStale,
  impactEstimate,
}: PrintableBlueprintReportProps) {
  if (!blueprint || isStale) {
    return null;
  }

  return (
    <article
      aria-label="Printable Project Blueprint Report"
      className="print-only space-y-5 text-[#181c1d]"
    >
      <header className="print-avoid-break border-b-2 border-[#006067] pb-4">
        <p className="text-[9pt] font-bold uppercase tracking-wider text-[#774e00]">
          Independent Technical Assessment Prototype — Not an Official Cynbit
          Service
        </p>
        <h1 className="mt-1 text-[20pt] font-extrabold text-[#181c1d]">
          Cynbit Blueprint — Structured Project Brief
        </h1>
        <p className="mt-1 text-[9.5pt] text-[#3e494a]">
          Generated: {blueprint.generatedAtIso} | Clarity:{" "}
          {blueprint.clarityAssessment} | Status: {blueprint.status} | Personal
          contact information excluded by default
        </p>
      </header>

      <section className="print-avoid-break rounded-lg border border-[#bdc9ca] p-3.5">
        <h2 className="text-[11pt] font-extrabold text-[#006067]">
          1. Business Objectives Summary
        </h2>
        <p className="mt-1 text-[10pt] leading-relaxed">
          {blueprint.businessObjectiveSummary}
        </p>
      </section>

      <section className="print-avoid-break">
        <h2 className="text-[11pt] font-extrabold text-[#006067]">
          2. Recommended Services &amp; Products
        </h2>
        <p className="mt-0.5 text-[8.5pt] text-[#3e494a]">
          {blueprint.scoreExplanationNote}
        </p>
        {blueprint.primaryRecommendation ? (
          <div className="print-exact mt-2 rounded-lg border border-[#006067] bg-[#f7fafa] p-3">
            <p className="text-[10.5pt] font-extrabold">
              Primary Fit: {blueprint.primaryRecommendation.name} (
              {blueprint.primaryRecommendation.categoryLabel}) — Rule Relevance{" "}
              {blueprint.primaryRecommendation.score}/100
            </p>
            <p className="mt-1 text-[9.5pt]">
              {blueprint.primaryRecommendation.reasoning}
            </p>
            <ul className="mt-1.5 list-disc pl-5 text-[9pt]">
              {blueprint.primaryRecommendation.matchedFactors.map((factor) => (
                <li key={factor}>{factor}</li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mt-1 text-[9.5pt]">
            Insufficient operational signal to prescribe a primary service or
            product without guessing.
          </p>
        )}

        {blueprint.complementaryRecommendations.length > 0 ? (
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[9.5pt]">
            {blueprint.complementaryRecommendations.map((item) => (
              <li key={item.id}>
                <strong>{item.name}</strong> ({item.categoryLabel}, relevance{" "}
                {item.score}/100): {item.reasoning}
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <section className="print-avoid-break">
        <h2 className="text-[11pt] font-extrabold text-[#006067]">
          3. Proposed Conceptual Solution Architecture
        </h2>
        <p className="mt-0.5 text-[8.5pt] text-[#3e494a]">
          {blueprint.architecture.label}
        </p>
        {blueprint.architecture.isReady ? (
          <>
            <p className="mt-1 text-[9.5pt] font-semibold">
              {blueprint.architecture.solutionFamily}:{" "}
              {blueprint.architecture.linearFlowSummary}
            </p>
            <table className="mt-2 w-full border-collapse text-left text-[8.5pt]">
              <thead>
                <tr className="border-b border-[#bdc9ca]">
                  <th className="py-1 pr-2 font-bold">Stage</th>
                  <th className="py-1 pr-2 font-bold">Node</th>
                  <th className="py-1 pr-2 font-bold">Purpose &amp; Role</th>
                  <th className="py-1 font-bold">Assumptions</th>
                </tr>
              </thead>
              <tbody>
                {blueprint.architecture.nodes.map((node) => (
                  <tr key={node.id} className="border-b border-[#e6e9e9]">
                    <td className="py-1 pr-2 align-top font-semibold">
                      {node.stageLabel}
                    </td>
                    <td className="py-1 pr-2 align-top font-bold">
                      {node.title}
                    </td>
                    <td className="py-1 pr-2 align-top">
                      {node.purpose} ({node.role})
                    </td>
                    <td className="py-1 align-top">
                      {node.assumptions.join("; ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ) : (
          <p className="mt-1 text-[9.5pt]">
            {blueprint.architecture.unavailableReason}
          </p>
        )}
      </section>

      <section className="print-avoid-break">
        <h2 className="text-[11pt] font-extrabold text-[#006067]">
          4. Proposed Implementation Roadmap
        </h2>
        <p className="mt-0.5 text-[8.5pt] text-[#3e494a]">
          {blueprint.roadmap.disclaimer}
        </p>
        <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-[9pt]">
          {blueprint.roadmap.stages.map((stage) => (
            <li key={stage.stageNumber}>
              <strong>{stage.title}:</strong> {stage.focus}
            </li>
          ))}
        </ol>
      </section>

      {blueprint.impactEstimatorRelevant && impactEstimate?.valid ? (
        <section className="print-avoid-break rounded-lg border border-[#bdc9ca] p-3">
          <h2 className="text-[11pt] font-extrabold text-[#006067]">
            5. Illustrative Capacity Estimate (User Assumptions)
          </h2>
          <p className="mt-1 text-[9pt]">
            Baseline: {impactEstimate.currentMonthlyHours} hrs/month | Assumed
            Reduction: {impactEstimate.reductionPercent}% | Monthly Hours
            Recovered: {impactEstimate.monthlyHoursRecovered} hrs/month (
            {impactEstimate.annualHoursRecovered} hrs/year) | Remaining Manual
            Effort: {impactEstimate.remainingMonthlyHours} hrs/month |
            Illustrative Gross Capacity ({impactEstimate.currency}):{" "}
            {formatCapacityCurrency(
              impactEstimate.monthlyCapacityValue,
              impactEstimate.currency
            )}
            /month
          </p>
          <p className="mt-1 text-[8pt] text-[#3e494a]">
            {impactEstimate.disclaimer}
          </p>
        </section>
      ) : null}

      <section className="print-avoid-break">
        <h2 className="text-[11pt] font-extrabold text-[#006067]">
          6. Captured Requirements &amp; Constraints
        </h2>
        <ul className="mt-1 grid grid-cols-2 gap-x-4 gap-y-1 text-[9pt]">
          {blueprint.capturedRequirements.map((req) => (
            <li key={req.label}>
              <strong>{req.label}:</strong> {req.value}
            </li>
          ))}
        </ul>
      </section>

      <section className="print-avoid-break">
        <h2 className="text-[11pt] font-extrabold text-[#006067]">
          7. Assumptions, Open Questions &amp; Next Steps
        </h2>
        <ul className="mt-1 list-disc space-y-0.5 pl-5 text-[9pt]">
          {blueprint.assumptionsAndUnknowns.map((item) => (
            <li key={item}>{item}</li>
          ))}
          {blueprint.openQuestions.map((question) => (
            <li key={question}>
              <strong>Open Question:</strong> {question}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
