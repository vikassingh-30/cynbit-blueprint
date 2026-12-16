"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Cpu,
  FileText,
  Layers,
  PlayCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useMotionPreference } from "./MotionProvider";

const HERO_PREVIEW_TRACKS = [
  {
    id: "docs",
    tabLabel: "Document AI",
    ambition: "Eliminate PDF & invoice re-entry",
    contextSignal: "manual-spreadsheets • fintech",
    matchedOffering: "LLM Automation",
    offeringKind: "AI Automation Suite",
    score: "92 / 100 rule fit",
    nodes: [
      "01 PDFs & Email",
      "02 LLM Extract",
      "03 Human Review",
      "04 ERP Sync",
    ],
    briefTag: "INR Capacity Estimator + .md / .pdf",
  },
  {
    id: "property",
    tabLabel: "Property Ops",
    ambition: "Unify units, tenants & rent dues",
    contextSignal: "?product=tenantease preserved",
    matchedOffering: "TenantEase",
    offeringKind: "Proprietary SaaS Platform",
    score: "100 / 100 rule fit",
    nodes: [
      "01 Units Registry",
      "02 Tenant Profiles",
      "03 Rent Auto-Alerts",
      "04 Ledger View",
    ],
    briefTag: "5-Stage SaaS Rollout + Brief",
  },
  {
    id: "reviews",
    tabLabel: "Reputation AI",
    ambition: "Centralize multi-branch reviews",
    contextSignal: "?product=revio preserved",
    matchedOffering: "Revio",
    offeringKind: "Proprietary SaaS Platform",
    score: "100 / 100 rule fit",
    nodes: [
      "01 Review Sync",
      "02 Sentiment AI",
      "03 Response Engine",
      "04 Branch Roles",
    ],
    briefTag: "Role Governance + Architecture",
  },
] as const;

export function ArchitecturalHero() {
  const { prefersReducedMotion } = useMotionPreference();
  const [activeTrackId, setActiveTrackId] = useState<string>(
    HERO_PREVIEW_TRACKS[0].id
  );

  const activeTrack =
    HERO_PREVIEW_TRACKS.find((t) => t.id === activeTrackId) ??
    HERO_PREVIEW_TRACKS[0];

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    e.currentTarget.style.setProperty("--mx", `${x}%`);
    e.currentTarget.style.setProperty("--my", `${y}%`);
  }

  function handleTriggerTour() {
    window.dispatchEvent(new Event("cb-start-reviewer-tour"));
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="no-print rounded-3xl border border-[#bdc9ca]/60 bg-white p-5 shadow-xs sm:p-7 lg:p-9"
    >
      <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-8">
        {/* Left Editorial Column (Immediate SSR LCP visibility — zero opacity:0 delay) */}
        <div className="cb-hero-enter lg:col-span-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#774e00]/20 bg-[#ffddb3]/65 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#291800]">
              <Sparkles className="h-3.5 w-3.5 text-[#774e00]" aria-hidden="true" />
              From business ambition to engineered reality
            </span>
          </div>

          <h1
            id="hero-heading"
            className="mt-4 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold tracking-tight text-[#181c1d] sm:text-4xl sm:leading-[1.1]"
          >
            Turn vague inquiries into{" "}
            <span className="text-[#006067]">
              structured solution blueprints.
            </span>
          </h1>

          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#3e494a] sm:text-[15px]">
            An adaptive 4-step discovery engine enhancing Cynbit&apos;s{" "}
            <strong className="text-[#181c1d]">The Blueprint</strong> inquiry
            flow — translating plain business goals into deterministic service
            and SaaS recommendations, interactive conceptual architecture, and
            printable briefs while preserving Quick Inquiry.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#blueprint-builder"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#006067] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#007b83] sm:text-sm"
            >
              Start Building Blueprint
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={handleTriggerTour}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#006067]/35 bg-[#e6f2f3]/65 px-4 py-2.5 text-xs font-bold text-[#00454a] transition hover:border-[#006067] hover:bg-[#e6f2f3] sm:text-sm"
            >
              <PlayCircle className="h-4 w-4 text-[#006067]" aria-hidden="true" />
              Explore a 90-second interactive demo
            </button>

            <Link
              href="/evaluation"
              prefetch={false}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#bdc9ca] bg-[#f7fafa] px-4 py-2.5 text-xs font-bold text-[#181c1d] transition hover:border-[#006067] hover:text-[#006067] sm:text-sm"
            >
              Before / After &amp; Evaluation
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-semibold text-[#3e494a]">
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-[#006067]" aria-hidden="true" />
              12 Cynbit Services + 3 SaaS Products
            </span>
            <span>•</span>
            <span>Deterministic Rules (Zero External AI APIs)</span>
            <span>•</span>
            <span>No Data Stored</span>
          </div>
        </div>

        {/* Right Cinematic 2.5D Dark-Teal Architectural Blueprint Chamber */}
        <div className="cb-hero-enter lg:col-span-6">
          <div
            onPointerMove={handlePointerMove}
            aria-label="Interactive architectural preview showing how business goals flow into Cynbit Blueprint recommendations, workflow nodes, and project briefs"
            className="cb-arch-chamber relative overflow-hidden rounded-2xl border border-[#006067]/40 p-4 text-white shadow-[0_24px_54px_-24px_rgba(6,40,44,0.55)] sm:p-5"
          >
            {/* Top Chamber Header + Live Sample Track Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#ffddb3]">
                <span className="cb-pulse-beacon inline-block h-2 w-2 rounded-full bg-[#ffddb3]" />
                Requirement-to-Architecture Chamber
              </div>

              <div
                role="group"
                aria-label="Preview transformation examples"
                className="inline-flex rounded-full border border-white/15 bg-black/25 p-0.5"
              >
                {HERO_PREVIEW_TRACKS.map((track) => {
                  const selected = track.id === activeTrack.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setActiveTrackId(track.id)}
                      className={`min-h-[28px] cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-bold transition-colors ${
                        selected
                          ? "bg-[#ffddb3] text-[#06282c]"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      {track.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2.5D Layered Pipeline Stage */}
            <div className="relative mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-center">
              {/* Column 1: Business Inputs */}
              <div className="space-y-2.5">
                <div className="rounded-xl border border-white/15 bg-[#0b393e]/95 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#ffddb3]">
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    Business Ambition
                  </div>
                  <p className="mt-1 text-xs font-bold leading-snug text-white">
                    {activeTrack.ambition}
                  </p>
                </div>

                <div className="rounded-xl border border-white/15 bg-[#0b393e]/95 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-teal-200">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    Adaptive Context
                  </div>
                  <p className="mt-1 font-mono text-[10.5px] text-teal-100">
                    {activeTrack.contextSignal}
                  </p>
                </div>
              </div>

              {/* Column 2: Animated SVG Bezier Conduits + Blueprint Core */}
              <div className="relative flex flex-col items-center justify-center">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 56"
                  className="hidden h-12 w-full sm:block"
                >
                  <path
                    d="M 6 14 C 52 14, 48 28, 86 28"
                    fill="none"
                    stroke="#5eead4"
                    strokeWidth="1.75"
                    className="cb-flow-path"
                  />
                  <path
                    d="M 6 42 C 52 42, 48 28, 86 28"
                    fill="none"
                    stroke="#ffddb3"
                    strokeWidth="1.5"
                    className="cb-flow-path"
                  />
                  <path
                    d="M 94 28 C 132 28, 128 14, 174 14"
                    fill="none"
                    stroke="#5eead4"
                    strokeWidth="1.75"
                    className="cb-flow-path"
                  />
                  <path
                    d="M 94 28 C 132 28, 128 42, 174 42"
                    fill="none"
                    stroke="#ffddb3"
                    strokeWidth="1.5"
                    className="cb-flow-path"
                  />
                </svg>

                <div className="w-full rounded-xl border border-[#5eead4]/40 bg-[#006067] p-3 text-center shadow-md">
                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-extrabold tracking-wide text-white">
                    <Cpu className="h-3.5 w-3.5 text-[#ffddb3]" aria-hidden="true" />
                    Blueprint Engine
                  </div>
                  <p className="mt-0.5 text-[10px] text-teal-100">
                    Deterministic rules &amp; architecture projection
                  </p>
                </div>
              </div>

              {/* Column 3: Engineered Outputs */}
              <div
                key={activeTrack.id}
                className="cb-step-forward space-y-2.5"
              >
                <div className="rounded-xl border border-[#ffddb3]/45 bg-white p-3 text-[#181c1d] shadow-md">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-[#006067]">
                      Matched Fit
                    </span>
                    <span className="rounded bg-[#ffddb3] px-1.5 py-0.5 text-[9.5px] font-extrabold text-[#291800]">
                      {activeTrack.score}
                    </span>
                  </div>
                  <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold text-[#181c1d]">
                    {activeTrack.matchedOffering}
                  </p>
                  <p className="text-[10px] text-[#3e494a]">
                    {activeTrack.offeringKind}
                  </p>
                </div>

                <div className="rounded-xl border border-white/20 bg-[#0b393e]/95 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-teal-200">
                    <FileText className="h-3.5 w-3.5 text-[#ffddb3]" aria-hidden="true" />
                    Architecture Nodes
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {activeTrack.nodes.map((nodeLabel) => (
                      <span
                        key={nodeLabel}
                        className="rounded bg-black/30 px-1.5 py-0.5 font-mono text-[9.5px] text-white"
                      >
                        {nodeLabel}
                      </span>
                    ))}
                  </div>
                  <p className="mt-1.5 text-[10px] font-semibold text-[#ffddb3]">
                    {activeTrack.briefTag}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
