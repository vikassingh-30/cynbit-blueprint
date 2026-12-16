import Link from "next/link";
import { ArrowLeft, CheckCircle2, Info, XCircle } from "lucide-react";
import { BeforeAfterComparison } from "@/components/BeforeAfterComparison";
import { Navbar } from "@/components/Navbar";
import { runScenarioEvaluation } from "@/lib/evaluation/runner";

export default function EvaluationPage() {
  const report = runScenarioEvaluation();

  return (
    <div className="min-h-screen bg-[#f7fafa]">
      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-6xl space-y-8 px-4 py-7 focus:outline-none sm:px-6 sm:py-10"
      >
        <section className="rounded-3xl border border-[#bdc9ca]/55 bg-white p-6 shadow-xs sm:p-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006067] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to The Blueprint Workspace
          </Link>

          <div className="mt-4">
            <span className="inline-block rounded bg-[#ffddb3] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#291800]">
              Scenario-Based Prototype Evaluation
            </span>
            <h1 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold tracking-tight text-[#181c1d] sm:text-4xl">
              Problem Analysis, Before/After &amp; Deterministic Engine
              Evaluation
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#3e494a]">
              This page documents the verified UX gaps found on{" "}
              <strong className="text-[#181c1d]">cynbit.in</strong>, why both
              Guided Discovery and Quick Inquiry coexist, and how our rule-based
              engine performs across{" "}
              <strong className="text-[#181c1d]">
                {report.totalScenarios} pre-specified test scenarios
              </strong>
              . All metrics below reflect controlled scenario testing rather than
              live production traffic.
            </p>
          </div>
        </section>

        {/* Verified Inquiry Evidence & Design Rationale */}
        <section
          aria-labelledby="findings-summary-heading"
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-4"
        >
          <h2 id="findings-summary-heading" className="sr-only">
            Audit Evidence and Design Rationale
          </h2>
          <article className="rounded-2xl border border-[#bdc9ca]/55 bg-white p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#774e00]">
              1. Observed /contact Experience
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#3e494a]">
              &ldquo;The Blueprint.&rdquo; currently collects 5 generic fields (
              <code>fullName</code>, <code>email</code>, <code>company</code>,
              plain-text <code>industry</code>, <code>message</code>) with no
              service selector, SaaS fit guidance, or structured scoping.
            </p>
          </article>
          <article className="rounded-2xl border border-[#bdc9ca]/55 bg-white p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#774e00]">
              2. Lost Product/Service Context
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#3e494a]">
              On <code>/products</code>, clicking{" "}
              <em>Schedule Tour</em> (TenantEase) or{" "}
              <em>Audit Reputation Architecture</em> (Revio) keeps{" "}
              <code>Studio</code> selected at <code>#inquiry</code>, and{" "}
              <code>/contact</code> links drop all originating context.
            </p>
          </article>
          <article className="rounded-2xl border border-[#bdc9ca]/55 bg-white p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#006067]">
              3. Preserving Context &amp; Completeness
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#3e494a]">
              Validated URL params (<code>?service=</code>, <code>?product=</code>)
              flow cleanly across Guided Discovery and Quick Inquiry, raising
              structured scoping completeness from{" "}
              <strong>{report.baselineFormCompletenessPercent}%</strong> (1/7
              dimensions) to{" "}
              <strong>{report.averageCompletenessPercent}%</strong> average
              across scenarios.
            </p>
          </article>
          <article className="rounded-2xl border border-[#bdc9ca]/55 bg-white p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#006067]">
              4. Why Quick Inquiry Remains
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#3e494a]">
              Buyers who already have a written RFP or urgent direct question
              should never be forced through a 4-step wizard. Progressive
              disclosure stays strictly optional via the top tab switcher.
            </p>
          </article>
        </section>

        {/* Interactive Before / After Demonstration */}
        <BeforeAfterComparison />

        {/* 24-Scenario Evaluation Metrics */}
        <section
          aria-labelledby="metrics-heading"
          className="rounded-3xl border border-[#bdc9ca]/55 bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#006067]">
                Fixed Scenario Benchmark ({report.totalScenarios} Scenarios)
              </p>
              <h2
                id="metrics-heading"
                className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-[#181c1d] sm:text-2xl"
              >
                Scenario-Based Recommendation Evaluation Results
              </h2>
              <p className="mt-1 text-xs text-[#3e494a]">
                Expected acceptable IDs were locked prior to execution. Metrics
                reflect deterministic rule alignment on synthetic scenarios —
                not independent production accuracy.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="rounded-2xl bg-[#f1f4f4] p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#3e494a]">
                Top-1 Match (Ready)
              </span>
              <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#006067]">
                {report.top1MatchRatePercent}%
              </p>
              <span className="text-xs text-[#3e494a]">
                {report.top1MatchCount} / {report.readyScenarioCount} scenarios
              </span>
            </div>

            <div className="rounded-2xl bg-[#f1f4f4] p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#3e494a]">
                Top-3 Match (Ready)
              </span>
              <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#006067]">
                {report.top3MatchRatePercent}%
              </p>
              <span className="text-xs text-[#3e494a]">
                {report.top3MatchCount} / {report.readyScenarioCount} scenarios
              </span>
            </div>

            <div className="rounded-2xl bg-[#f1f4f4] p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#3e494a]">
                Insufficient-Info Guard
              </span>
              <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#181c1d]">
                {report.insufficientHandlingRatePercent}%
              </p>
              <span className="text-xs text-[#3e494a]">
                {report.insufficientHandlingCorrect} / {report.totalScenarios}{" "}
                status checks
              </span>
            </div>

            <div className="rounded-2xl bg-[#f1f4f4] p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#3e494a]">
                Explanation Coverage
              </span>
              <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#181c1d]">
                {report.explanationCoveragePercent}%
              </p>
              <span className="text-xs text-[#3e494a]">
                Matched factors &amp; open questions
              </span>
            </div>

            <div className="rounded-2xl bg-[#ffddb3]/45 p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#774e00]">
                Avg Rubric Completeness
              </span>
              <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#291800]">
                {report.averageCompletenessPercent}%
              </p>
              <span className="text-xs text-[#291800]/80">
                vs. {report.baselineFormCompletenessPercent}% on generic /contact
              </span>
            </div>
          </div>

          {/* Transparent Scenario Table */}
          <div
            tabIndex={0}
            role="region"
            aria-label="24-scenario recommendation evaluation table"
            className="mt-6 overflow-x-auto rounded-lg"
          >
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#bdc9ca] text-[#181c1d]">
                  <th className="py-2.5 pr-3 font-bold">Scenario</th>
                  <th className="py-2.5 pr-3 font-bold">Expected Top-1</th>
                  <th className="py-2.5 pr-3 font-bold">Actual Top-1</th>
                  <th className="py-2.5 pr-3 font-bold">Actual Top-3</th>
                  <th className="py-2.5 pr-3 font-bold">Top-1</th>
                  <th className="py-2.5 font-bold">Top-3</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#bdc9ca]/35">
                {report.rows.map((row) => (
                  <tr key={row.id}>
                    <td className="py-2.5 pr-3 font-semibold text-[#181c1d]">
                      {row.title}
                      <span className="ml-1.5 rounded bg-[#f1f4f4] px-1.5 py-0.5 text-[10px] font-medium text-[#3e494a]">
                        {row.category}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 text-[#3e494a]">
                      {row.expectedStatus === "insufficient-information"
                        ? "insufficient-info"
                        : row.expectedTop1Ids.join(" | ")}
                    </td>
                    <td className="py-2.5 pr-3 font-semibold text-[#006067]">
                      {row.actualStatus === "insufficient-information"
                        ? "insufficient-info"
                        : (row.actualTop1Id ?? "none")}
                    </td>
                    <td className="py-2.5 pr-3 text-[#3e494a]">
                      {row.actualTop3Ids.length > 0
                        ? row.actualTop3Ids.join(", ")
                        : "n/a"}
                    </td>
                    <td className="py-2.5 pr-3">
                      {row.top1Matched ? (
                        <span className="inline-flex items-center gap-1 font-bold text-[#006067]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Pass
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-bold text-[#774e00]">
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Miss
                        </span>
                      )}
                    </td>
                    <td className="py-2.5">
                      {row.top3Matched ? (
                        <span className="inline-flex items-center gap-1 font-bold text-[#006067]">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Pass
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-bold text-[#774e00]">
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Miss
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 rounded-2xl bg-[#f1f4f4] p-5 text-xs text-[#3e494a]">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#006067]" aria-hidden="true" />
              <div className="space-y-3">
                <div>
                  <p className="font-bold text-[#181c1d]">
                    Documented Limitations of the Rule-Based Recommendation Engine
                  </p>
                  <ul className="mt-1 list-disc space-y-1 pl-4">
                    <li>
                      <strong>Broad objective sub-weights:</strong> Under multi-service
                      broad objectives (such as <code>search-conversion</code> or{" "}
                      <code>scale-cloud</code>), higher base objective weights on{" "}
                      <code>technical-seo</code> (+40) and{" "}
                      <code>cloud-infrastructure</code> (+44) can push{" "}
                      <code>performance-ads</code> (Scenario 14, ranked #3 behind{" "}
                      <code>crm-automation</code> and <code>technical-seo</code>)
                      or <code>backend-systems</code> (Scenario 9, ranked #2)
                      below Top-1 unless a matching originating context parameter
                      is also supplied.
                    </li>
                    <li>
                      <strong>No semantic free-text parsing:</strong> By design
                      (to stay deterministic and avoid ungrounded LLM claims),
                      optional free-text <code>projectNotes</code> are preserved
                      verbatim in the brief rather than altering scores.
                    </li>
                    <li>
                      <strong>Synthetic benchmark scope:</strong> These 24
                      scenarios evaluate deterministic catalog alignment and
                      missing-signal guards; real customer conversion impact can
                      only be measured in a controlled live pilot.
                    </li>
                  </ul>
                </div>

                <div className="grid gap-3 border-t border-[#bdc9ca]/55 pt-3 md:grid-cols-2">
                  <div>
                    <p className="font-bold text-[#181c1d]">
                      Seven-Dimension Completeness Rubric &amp; Free-Text Tradeoff
                    </p>
                    <p className="mt-1 leading-relaxed">
                      The <strong>14% vs. 78%</strong> comparison evaluates{" "}
                      <strong>structured field capture</strong> across 7 core scoping
                      dimensions (objectives, domain/industry, maturity, active
                      adaptive signals, team scale, timeline, priority) — plus live
                      clarity &amp; tech stack in the interactive summary. Because
                      the existing <code>/contact</code> form has only one
                      optional domain field (<code>industry</code> = 1/7 = 14%),
                      its <code>message</code> textarea <em>can</em> capture rich
                      project details in prose when a buyer already knows what to
                      specify; Cynbit Blueprint prompts unprompted clarity without
                      replacing free-text Quick Inquiry.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-[#181c1d]">
                      Scenario Agreement, Anticipated Benefits &amp; Lab Benchmarks
                    </p>
                    <p className="mt-1 leading-relaxed">
                      <strong>Scenario agreement ≠ production accuracy:</strong>{" "}
                      22/22 Top-1/Top-3 agreement and 24/24 status checks confirm
                      locked synthetic expectations, whereas production relevance
                      and anticipated downstream outcomes (shorter sales triage,
                      higher discovery-call quality) are unmeasured hypotheses
                      outside live usage. Lighthouse benchmarks (Desktop
                      100/100/100/100; Mobile 97/100/100/100; CLS 0) reflect
                      local production-build lab runs under Lighthouse 13.8.0
                      simulated throttling and do not measure real-user Core Web
                      Vitals or field INP.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
