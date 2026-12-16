"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const COMPARISON_EXAMPLES = [
  {
    id: "property",
    label: "Property Manager",
    launchHref: "/?product=tenantease#blueprint-builder",
    existingContact: {
      fullName: "Neha Sharma (Fictional)",
      email: "neha.demo@example.com",
      company: "Skyline Stays",
      industry: "Real Estate",
      message:
        "We have 4 buildings and need help organizing rent reminders and tracking tenants because spreadsheets are getting messy.",
      gaps: [
        "No indication whether TenantEase SaaS fits vs bespoke app build",
        "Unknown team size, urgency, or unit/onboarding priorities",
        "No carried product context if clicked from /products -> Speak to an architect",
      ],
    },
    blueprintBrief: {
      context: "Product Preference: TenantEase (or discovered via Goals)",
      objective:
        "Centralize property units, tenants & rent collection (Manual spreadsheets -> automated tracking)",
      recommendation:
        "TenantEase (Primary Match) — Rent & Payment Intelligence, Auto Reminders, Unit Tracking",
      architecture:
        "Buildings & Vacancy Registry -> Tenant Profiles & ID -> Rent Tracking & Reminders -> Central Operations Dashboard",
      readiness:
        "Includes 5-stage rollout roadmap, optional capacity hours estimate, and downloadable .md / .json / PDF brief",
    },
  },
  {
    id: "reviews",
    label: "Multi-Location Brand",
    launchHref: "/?product=revio#blueprint-builder",
    existingContact: {
      fullName: "Rohan Verma (Fictional)",
      email: "rohan.demo@example.com",
      company: "Urban Bites Hospitality",
      industry: "Hospitality",
      message:
        "Looking for AI automation for our Google reviews across 12 locations.",
      gaps: [
        "Generic 'AI automation' request forces manual clarification instead of surfacing Revio immediately",
        "Missing branch governance requirements (Admin / Manager / Advisor)",
        "Clicking Audit Reputation Architecture on /products#inquiry leaves Studio selected by default",
      ],
    },
    blueprintBrief: {
      context: "Product Preference: Revio (preserved in URL & Quick Inquiry)",
      objective:
        "Manage customer reviews & multi-location sentiment (Active SaaS stack)",
      recommendation:
        "Revio (Primary Match) + AI Stack Integration / CRM Automation (Supporting)",
      architecture:
        "Google & Social Review Sources -> Multi-Branch Sync Hub -> Sentiment & AI Response Engine -> Role-Based Governance",
      readiness:
        "Captures branch oversight requirements, tone assumptions, and review-response workflow steps upfront",
    },
  },
  {
    id: "docs",
    label: "Fintech Operations",
    launchHref: "/?service=llm-automation#blueprint-builder",
    existingContact: {
      fullName: "Ananya Iyer (Fictional)",
      email: "ananya.demo@example.com",
      company: "FinLedger Ops",
      industry: "Fintech",
      message:
        "Our staff spend too much time copying data from PDF forms into our system.",
      gaps: [
        "Unclear whether client needs Autonomous Agents, LLM Automation, or full-stack rebuild",
        "No visibility into source tools (spreadsheets vs ERP API) or human-review guardrails",
        "No structured brief for Cynbit architects prior to discovery call",
      ],
    },
    blueprintBrief: {
      context: "Service Preference: LLM Automation",
      objective:
        "Eliminate manual document & data entry work + Embed AI into existing workflows",
      recommendation:
        "LLM Automation (Primary Match) + AI Stack Integration (Supporting)",
      architecture:
        "PDF & Form Sources -> LLM Extraction -> Schema Validation -> Human Review & Exception Queue -> Target Workflow",
      readiness:
        "Flags sample-accuracy open questions, human review checkpoints, and illustrative capacity hours",
    },
  },
] as const;

export function BeforeAfterComparison() {
  const [selectedId, setSelectedId] = useState<string>(COMPARISON_EXAMPLES[0].id);
  const current =
    COMPARISON_EXAMPLES.find((c) => c.id === selectedId) ??
    COMPARISON_EXAMPLES[0];

  return (
    <section
      aria-labelledby="before-after-heading"
      className="rounded-3xl border border-[#bdc9ca]/55 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#bdc9ca]/35 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#774e00]">
            Interactive Comparison
          </p>
          <h2
            id="before-after-heading"
            className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-[#181c1d] sm:text-2xl"
          >
            Existing Generic Inquiry vs. Cynbit Blueprint
          </h2>
          <p className="mt-1 text-xs text-[#3e494a]">
            Illustrative comparison using fictional requirements — not claimed
            production conversion data.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {COMPARISON_EXAMPLES.map((example) => {
            const active = example.id === current.id;
            return (
              <button
                key={example.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedId(example.id)}
                className={`min-h-[40px] cursor-pointer rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? "border-[#006067] bg-[#006067] text-white"
                    : "border-[#bdc9ca] bg-[#f7fafa] text-[#181c1d] hover:border-[#006067]"
                }`}
              >
                {example.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {/* Before */}
        <article className="rounded-2xl border border-[#bdc9ca]/60 bg-[#f1f4f4] p-5">
          <span className="inline-block rounded bg-[#e6e9e9] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#3e494a]">
            Before: Existing /contact 5-Field Form
          </span>
          <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#181c1d]">
            Generic Free-Text Submission
          </h3>

          <dl className="mt-3 space-y-1.5 rounded-xl bg-white p-3.5 text-xs text-[#3e494a]">
            <div>
              <dt className="inline font-bold text-[#181c1d]">Name / Org: </dt>
              <dd className="inline">
                {current.existingContact.fullName} —{" "}
                {current.existingContact.company}
              </dd>
            </div>
            <div>
              <dt className="inline font-bold text-[#181c1d]">Industry: </dt>
              <dd className="inline">{current.existingContact.industry}</dd>
            </div>
            <div>
              <dt className="font-bold text-[#181c1d]">Message:</dt>
              <dd className="mt-0.5 italic">
                &ldquo;{current.existingContact.message}&rdquo;
              </dd>
            </div>
          </dl>

          <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#774e00]">
            Observed Triage Gaps
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-[#3e494a]">
            {current.existingContact.gaps.map((gap) => (
              <li key={gap}>{gap}</li>
            ))}
          </ul>
        </article>

        {/* After */}
        <article className="rounded-2xl border border-[#006067] bg-[#f7fafa] p-5">
          <span className="inline-block rounded bg-[#006067] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            After: Cynbit Blueprint Structured Brief
          </span>
          <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#181c1d]">
            Context-Preserved &amp; Architect-Ready
          </h3>

          <dl className="mt-3 space-y-2 rounded-xl border border-[#bdc9ca]/50 bg-white p-3.5 text-xs text-[#3e494a]">
            <div>
              <dt className="font-bold text-[#006067]">Carried Context</dt>
              <dd>{current.blueprintBrief.context}</dd>
            </div>
            <div>
              <dt className="font-bold text-[#006067]">Captured Objective</dt>
              <dd>{current.blueprintBrief.objective}</dd>
            </div>
            <div>
              <dt className="font-bold text-[#006067]">Matched Offering</dt>
              <dd className="font-semibold text-[#181c1d]">
                {current.blueprintBrief.recommendation}
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#006067]">
                Conceptual Architecture
              </dt>
              <dd>{current.blueprintBrief.architecture}</dd>
            </div>
            <div>
              <dt className="font-bold text-[#006067]">Deliverables Ready</dt>
              <dd>{current.blueprintBrief.readiness}</dd>
            </div>
          </dl>

          <div className="mt-4">
            <Link
              href={current.launchHref}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#006067] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#007b83]"
            >
              Try this context in The Blueprint
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
