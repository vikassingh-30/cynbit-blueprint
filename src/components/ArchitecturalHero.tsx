"use client";

import { useEffect, useRef, useState } from "react";
import nextDynamic from "next/dynamic";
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
import { getGsapWithScrollTrigger, isMotionDisabledInDom } from "@/lib/motion/gsapConfig";
import { useMotionPreference } from "./MotionProvider";

const HeroCanvas3D = nextDynamic(
  () => import("./HeroCanvas3D").then((mod) => mod.HeroCanvas3D),
  { ssr: false }
);

const HERO_PREVIEW_TRACKS = [
  {
    id: "docs",
    tabLabel: "Document AI",
    ambition: "Eliminate manual PDF & invoice re-entry",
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
    ambition: "Unify units, tenants & automated rent dues",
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
    ambition: "Centralize multi-branch customer reviews",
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
  const [enable3DCanvas, setEnable3DCanvas] = useState(false);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const heroSectionRef = useRef<HTMLElement | null>(null);

  const activeTrack =
    HERO_PREVIEW_TRACKS.find((t) => t.id === activeTrackId) ??
    HERO_PREVIEW_TRACKS[0];

  useEffect(() => {
    if (prefersReducedMotion || isMotionDisabledInDom()) {
      queueMicrotask(() => setEnable3DCanvas(false));
      return;
    }

    const canRun3D = window.innerWidth >= 640;
    let cancelled = false;
    let timeoutId: number | undefined;
    let idleId: number | undefined;

    if (canRun3D) {
      const start3D = () => {
        if (!cancelled) setEnable3DCanvas(true);
      };
      const win = window as Window & {
        requestIdleCallback?: (
          cb: () => void,
          opts?: { timeout: number }
        ) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(start3D, { timeout: 500 });
      } else {
        timeoutId = window.setTimeout(start3D, 250);
      }
    }

    const g = getGsapWithScrollTrigger();
    const root = heroSectionRef.current;
    const ctx =
      g && root
        ? g.gsap.context(() => {
            g.gsap.from(".hero-choreo-item", {
              y: 18,
              duration: 0.55,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform",
            });
          }, root)
        : null;

    return () => {
      cancelled = true;
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      if (idleId !== undefined) {
        (
          window as Window & { cancelIdleCallback?: (id: number) => void }
        ).cancelIdleCallback?.(idleId);
      }
      ctx?.revert();
    };
  }, [prefersReducedMotion]);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    const pctX = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const pctY = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    e.currentTarget.style.setProperty("--mx", `${pctX}%`);
    e.currentTarget.style.setProperty("--my", `${pctY}%`);
    setPointerOffset({ x: normX, y: normY });
  }

  function handlePointerLeave() {
    setPointerOffset({ x: 0, y: 0 });
  }

  function handleTriggerTour() {
    window.dispatchEvent(new Event("cb-start-reviewer-tour"));
  }

  return (
    <section
      ref={heroSectionRef}
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="no-print cb-hero-cosmos relative overflow-hidden border-b border-[#0f5f66]/40 text-white"
    >
      {/* Subtle blueprint structural coordinate lines */}
      <div
        aria-hidden="true"
        className="cb-dark-grid pointer-events-none absolute inset-0 opacity-70"
      />

      {/* Lightweight orbital wireframe backdrop (always present for mobile & reduced-motion) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 640"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
      >
        <circle
          cx="870"
          cy="310"
          r="220"
          fill="none"
          stroke="#5eead4"
          strokeWidth="1.25"
          className="cb-flow-path"
        />
        <circle
          cx="870"
          cy="310"
          r="155"
          fill="none"
          stroke="#ffddb3"
          strokeWidth="1"
        />
        <circle
          cx="715"
          cy="240"
          r="5"
          fill="#5eead4"
          className="cb-pulse-beacon"
        />
        <circle
          cx="960"
          cy="380"
          r="5"
          fill="#ffddb3"
          className="cb-pulse-beacon"
        />
      </svg>

      {/* Interactive Three.js 3D WebGL architectural engine background (>= 640px & motion on) */}
      {enable3DCanvas ? (
        <HeroCanvas3D
          activeTrackId={activeTrack.id}
          prefersReducedMotion={prefersReducedMotion}
          pointerOffset={pointerOffset}
        />
      ) : null}

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column (Full immediate SSR readability + GSAP stagger motion) */}
          <div className="lg:col-span-6">
            <div className="hero-choreo-item">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffddb3]/35 bg-[#ffddb3]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#ffddb3]">
                <Sparkles className="h-3.5 w-3.5 text-[#ffddb3]" aria-hidden="true" />
                From business ambition to engineered reality
              </span>
            </div>

            <h1
              id="hero-heading"
              className="hero-choreo-item mt-4 font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.06]"
            >
              Turn vague inquiries into{" "}
              <span className="bg-gradient-to-r from-[#5eead4] via-[#a7f3d0] to-[#ffddb3] bg-clip-text text-transparent">
                structured solution blueprints.
              </span>
            </h1>

            <p className="hero-choreo-item mt-4 max-w-xl text-sm leading-relaxed text-[#cbe7e8] sm:text-base">
              An interactive architectural engine enhancing Cynbit&apos;s{" "}
              <strong className="text-white">The Blueprint</strong> experience —
              turning plain business goals into explainable service fits,
              connected system nodes, and client-safe briefs while preserving
              Quick Inquiry.
            </p>

            <div className="hero-choreo-item mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#blueprint-builder"
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#ffddb3] px-6 py-2.5 text-xs font-extrabold text-[#291800] shadow-[0_12px_30px_-8px_rgba(255,221,179,0.5)] transition duration-200 hover:-translate-y-0.5 hover:bg-white sm:text-sm"
              >
                Start Building Blueprint
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleTriggerTour}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[#5eead4]/45 bg-[#06282c]/80 px-5 py-2.5 text-xs font-bold text-white backdrop-blur-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#5eead4] hover:bg-[#00454a] sm:text-sm"
              >
                <PlayCircle className="h-4 w-4 text-[#5eead4]" aria-hidden="true" />
                Explore a 90-second interactive demo
              </button>

              <Link
                href="/evaluation"
                prefetch={false}
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:border-white/50 hover:bg-white/15 sm:text-sm"
              >
                Before / After &amp; Evaluation
              </Link>
            </div>

            <div className="hero-choreo-item mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-[11px] font-semibold text-[#cbe7e8]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#5eead4]" aria-hidden="true" />
                12 Cynbit Services + 3 SaaS Products
              </span>
              <span className="text-[#5eead4]">•</span>
              <span>Deterministic Rule Engine (Zero Paid AI APIs)</span>
              <span className="text-[#5eead4]">•</span>
              <span>Zero PII Stored</span>
            </div>
          </div>

          {/* Right Floating Glass HUD Pipeline Overlay anchored in front of WebGL Space */}
          <div className="hero-choreo-item lg:col-span-6">
            <div
              aria-label="Interactive architectural preview showing how business goals flow into Cynbit Blueprint recommendations, workflow nodes, and project briefs"
              className="relative overflow-hidden rounded-[1.75rem] border border-[#5eead4]/30 bg-[#051f23]/82 p-4 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.8)] backdrop-blur-md sm:p-6"
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      transform: `perspective(1200px) rotateY(${pointerOffset.x * 4}deg) rotateX(${-pointerOffset.y * 4}deg)`,
                      transition: "transform 180ms ease-out",
                    }
              }
            >
              {/* Chamber Header + Live Domain Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3.5">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#ffddb3]">
                  <span className="cb-pulse-beacon inline-block h-2.5 w-2.5 rounded-full bg-[#ffddb3]" />
                  Live 3D Requirement Topology
                </div>

                <div
                  role="group"
                  aria-label="Preview transformation examples"
                  className="inline-flex rounded-full border border-white/20 bg-black/35 p-0.5"
                >
                  {HERO_PREVIEW_TRACKS.map((track) => {
                    const selected = track.id === activeTrack.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setActiveTrackId(track.id)}
                        className={`min-h-[30px] cursor-pointer rounded-full px-3 py-1 text-[10.5px] font-bold transition ${
                          selected
                            ? "bg-[#ffddb3] text-[#291800] shadow-xs"
                            : "text-[#cbe7e8] hover:text-white"
                        }`}
                      >
                        {track.tabLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2.5D Layered Pipeline Telemetry Cards */}
              <div className="relative mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-center">
                {/* Input Glass Column */}
                <div className="space-y-2.5">
                  <div className="cb-float-slow rounded-xl border border-white/20 bg-[#0b383e]/85 p-3 shadow-sm">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#ffddb3]">
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      Business Ambition
                    </div>
                    <p className="mt-1 text-xs font-bold leading-snug text-white">
                      {activeTrack.ambition}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/15 bg-[#072a2f]/90 p-3">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#5eead4]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      Adaptive Signal
                    </div>
                    <p className="mt-1 font-mono text-[10.5px] text-[#cbe7e8]">
                      {activeTrack.contextSignal}
                    </p>
                  </div>
                </div>

                {/* Animated Vector Conduit + Blueprint Engine Core */}
                <div className="relative flex flex-col items-center justify-center">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 56"
                    className="h-10 w-full sm:h-12"
                  >
                    <path
                      d="M 6 14 C 52 14, 48 28, 86 28"
                      fill="none"
                      stroke="#5eead4"
                      strokeWidth="2"
                      className="cb-flow-path"
                    />
                    <path
                      d="M 6 42 C 52 42, 48 28, 86 28"
                      fill="none"
                      stroke="#ffddb3"
                      strokeWidth="1.75"
                      className="cb-flow-path"
                    />
                    <path
                      d="M 94 28 C 132 28, 128 14, 174 14"
                      fill="none"
                      stroke="#5eead4"
                      strokeWidth="2"
                      className="cb-flow-path"
                    />
                    <path
                      d="M 94 28 C 132 28, 128 42, 174 42"
                      fill="none"
                      stroke="#ffddb3"
                      strokeWidth="1.75"
                      className="cb-flow-path"
                    />
                  </svg>

                  <div className="w-full rounded-xl border border-[#5eead4]/55 bg-gradient-to-br from-[#006067] to-[#00454a] p-3 text-center shadow-[0_12px_28px_-12px_rgba(94,234,212,0.45)]">
                    <div className="flex items-center justify-center gap-1.5 text-[11px] font-extrabold tracking-wide text-white">
                      <Cpu className="h-3.5 w-3.5 text-[#ffddb3]" aria-hidden="true" />
                      Blueprint Engine
                    </div>
                    <p className="mt-0.5 text-[10px] text-[#cbe7e8]">
                      Rules &amp; architecture synthesizer
                    </p>
                  </div>
                </div>

                {/* Output Stack */}
                <div key={activeTrack.id} className="cb-step-forward space-y-2.5">
                  <div className="rounded-xl border border-[#ffddb3]/70 bg-white p-3 text-[#181c1d] shadow-md">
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

                  <div className="rounded-xl border border-white/20 bg-[#0b383e]/90 p-3">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#5eead4]">
                      <FileText
                        className="h-3.5 w-3.5 text-[#ffddb3]"
                        aria-hidden="true"
                      />
                      Architecture Nodes
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {activeTrack.nodes.map((nodeLabel) => (
                        <span
                          key={nodeLabel}
                          className="rounded border border-white/10 bg-black/40 px-1.5 py-0.5 font-mono text-[9.5px] text-white"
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
      </div>
    </section>
  );
}
