"use client";

import { useEffect, useState } from "react";
import * as m from "motion/react-m";
import {
  ArrowDown,
  Info,
  Maximize2,
  Minimize2,
  RotateCcw,
  ShieldAlert,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { SPRING_TACTILE } from "@/lib/motion/presets";
import type { ConceptualArchitecture } from "@/types/blueprint";
import { useMotionPreference } from "./MotionProvider";

interface ArchitectureDiagramProps {
  architecture: ConceptualArchitecture;
}

function getCategoryAccent(stageLabel: string): {
  tagClass: string;
} {
  const lower = stageLabel.toLowerCase();
  if (lower.includes("escalation") || lower.includes("governance")) {
    return {
      tagClass: "bg-[#ffddb3] text-[#291800]",
    };
  }
  if (lower.includes("guardrail") || lower.includes("security")) {
    return {
      tagClass: "bg-[#e6e9e9] text-[#181c1d]",
    };
  }
  if (lower.includes("delivery") || lower.includes("action")) {
    return {
      tagClass: "bg-[#5eead4] text-[#041b1e]",
    };
  }
  return {
    tagClass: "bg-[#e6f2f3] text-[#00454a]",
  };
}

export function ArchitectureDiagram({
  architecture,
}: ArchitectureDiagramProps) {
  const { prefersReducedMotion } = useMotionPreference();
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    architecture.nodes[0]?.id ?? ""
  );
  const [zoomPercent, setZoomPercent] = useState<number>(100);
  const [expanded, setExpanded] = useState<boolean>(false);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded]);

  if (!architecture.isReady || architecture.nodes.length === 0) {
    return (
      <section
        aria-label="Conceptual solution architecture status"
        className="rounded-2xl border border-[#774e00]/30 bg-[#ffddb3]/35 p-5"
      >
        <div className="flex items-start gap-3">
          <ShieldAlert
            className="mt-0.5 h-5 w-5 shrink-0 text-[#774e00]"
            aria-hidden="true"
          />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#774e00]">
              {architecture.solutionFamily}
            </p>
            <h5 className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#291800]">
              {architecture.title}
            </h5>
            <p className="mt-1 text-sm text-[#291800]/90">
              {architecture.unavailableReason ?? architecture.summary}
            </p>
          </div>
        </div>
      </section>
    );
  }

  const activeIndex = Math.max(
    0,
    architecture.nodes.findIndex((n) => n.id === selectedNodeId)
  );
  const activeNode = architecture.nodes[activeIndex] ?? architecture.nodes[0]!;

  const canvasBody = (
    <div className="space-y-4">
      {/* Canvas Interactive Controls Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#cbe7e8]">
          <span className="inline-flex items-center gap-1 rounded-lg border border-[#5eead4]/35 bg-[#041b1e] px-2.5 py-1 text-[#5eead4]">
            Select any node to inspect ({architecture.nodes.length} active stages)
          </span>
          <span className="hidden sm:inline">
            • Upstream &amp; downstream connections pulse automatically
          </span>
        </div>

        <div
          role="group"
          aria-label="Architecture canvas controls"
          className="inline-flex items-center gap-1 rounded-xl border border-white/20 bg-[#041b1e] p-1"
        >
          <button
            type="button"
            onClick={() => setZoomPercent((z) => Math.max(85, z - 10))}
            disabled={zoomPercent <= 85}
            aria-label="Zoom out architecture diagram"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoomPercent(100)}
            aria-label={`${zoomPercent}% — Reset zoom to fit view`}
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg px-2 font-mono text-[11px] font-bold text-[#ffddb3] transition hover:bg-white/10"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            {zoomPercent}%
          </button>
          <button
            type="button"
            onClick={() => setZoomPercent((z) => Math.min(120, z + 10))}
            disabled={zoomPercent >= 120}
            aria-label="Zoom in architecture diagram"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="mx-0.5 h-4 w-px bg-white/20" />
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-pressed={expanded}
            aria-label={
              expanded
                ? "Close fullscreen architecture diagram"
                : "Expand architecture diagram fullscreen"
            }
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold text-[#5eead4] transition hover:bg-white/10 hover:text-white"
          >
            {expanded ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Expand</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Responsive Interactive Architecture Grid + Glowing Edge Energy Routing */}
      <div className="overflow-x-auto pb-1">
        <div
          role="group"
          aria-label="Interactive conceptual architecture nodes"
          style={
            zoomPercent === 100
              ? undefined
              : {
                  transform: `scale(${zoomPercent / 100})`,
                  transformOrigin: "top left",
                }
          }
          className="flex flex-col items-stretch gap-2 transition-transform duration-200 lg:flex-row lg:items-center"
        >
          {architecture.nodes.map((node, index) => {
            const isSelected = activeNode.id === node.id;
            const isAdjacent = Math.abs(index - activeIndex) === 1;
            const isConnectedEdge =
              index === activeIndex || index + 1 === activeIndex;
            const accent = getCategoryAccent(node.stageLabel);

            return (
              <div
                key={node.id}
                className="flex flex-1 flex-col items-center gap-2 lg:flex-row"
              >
                <m.button
                  type="button"
                  aria-pressed={isSelected}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  transition={SPRING_TACTILE}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`relative min-h-[90px] w-full flex-1 cursor-pointer rounded-2xl border p-3.5 text-left transition-all ${
                    isSelected
                      ? "border-[#ffddb3] bg-[#006067] text-white shadow-[0_14px_30px_-10px_rgba(94,234,212,0.5)] ring-2 ring-[#ffddb3]/40"
                      : isAdjacent
                        ? "border-[#5eead4]/65 bg-[#0b383e] text-white shadow-sm"
                        : "border-white/20 bg-[#082c31] text-white hover:border-[#5eead4]/65"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`inline-block rounded px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider ${
                        isSelected
                          ? "bg-[#ffddb3] text-[#291800]"
                          : accent.tagClass
                      }`}
                    >
                      {node.stageLabel}
                    </span>
                    {isAdjacent && !isSelected ? (
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#ffddb3]">
                        Linked
                      </span>
                    ) : null}
                  </div>
                  <span className="mt-2 block font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold leading-snug text-white">
                    {node.title}
                  </span>
                </m.button>

                {index < architecture.nodes.length - 1 ? (
                  <>
                    <ArrowDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 lg:hidden ${
                        isConnectedEdge ? "text-[#ffddb3]" : "text-[#5eead4]/55"
                      }`}
                    />
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 38 20"
                      className="hidden h-5 w-9 shrink-0 lg:block"
                    >
                      <path
                        d="M 2 10 L 31 10"
                        fill="none"
                        stroke={isConnectedEdge ? "#ffddb3" : "#5eead4"}
                        strokeOpacity={isConnectedEdge ? 1 : 0.45}
                        strokeWidth={isConnectedEdge ? "2.25" : "1.5"}
                        className={isConnectedEdge ? "cb-flow-path" : undefined}
                      />
                      <path
                        d="M 27 5 L 35 10 L 27 15"
                        fill="none"
                        stroke={isConnectedEdge ? "#ffddb3" : "#5eead4"}
                        strokeOpacity={isConnectedEdge ? 1 : 0.45}
                        strokeWidth={isConnectedEdge ? "2.25" : "1.5"}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* Node Inspector Card */}
      <m.div
        key={activeNode.id}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        role="region"
        aria-live="polite"
        aria-label={`Details for ${activeNode.title}`}
        className="rounded-2xl border border-[#5eead4]/30 bg-[#041b1e]/95 p-4 text-white shadow-md sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#5eead4]">
              Selected Node • {activeNode.stageLabel}
            </span>
            <h6 className="font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-white">
              {activeNode.title}
            </h6>
          </div>
          {activeNode.conditionalReason ? (
            <span className="rounded-full bg-[#ffddb3] px-3 py-0.5 text-[10px] font-extrabold text-[#291800]">
              {activeNode.conditionalReason}
            </span>
          ) : null}
        </div>

        <dl className="mt-3 grid gap-3 text-xs sm:grid-cols-2">
          <div>
            <dt className="font-bold text-[#ffddb3]">Purpose</dt>
            <dd className="mt-0.5 text-[#cbe7e8]">{activeNode.purpose}</dd>
          </div>
          <div>
            <dt className="font-bold text-[#ffddb3]">Proposed Role</dt>
            <dd className="mt-0.5 text-[#cbe7e8]">{activeNode.role}</dd>
          </div>
          <div>
            <dt className="font-bold text-[#ffddb3]">Relevant Requirement</dt>
            <dd className="mt-0.5 text-[#cbe7e8]">
              {activeNode.relevantRequirement}
            </dd>
          </div>
          <div>
            <dt className="font-bold text-[#ffddb3]">
              Dependencies &amp; Assumptions
            </dt>
            <dd className="mt-0.5 text-[#cbe7e8]">
              {[...activeNode.dependencies, ...activeNode.assumptions].join(
                " • "
              )}
            </dd>
          </div>
        </dl>
      </m.div>

      {/* Accessible Textual Equivalent & Advisory Label */}
      <div className="flex items-start gap-2 text-[11px] text-[#cbe7e8]">
        <Info
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5eead4]"
          aria-hidden="true"
        />
        <div>
          <p className="font-semibold text-white">{architecture.label}</p>
          <p className="mt-0.5">
            <strong>Text flow:</strong> {architecture.linearFlowSummary}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <section
        id="result-architecture"
        aria-labelledby="conceptual-arch-heading"
        className="cb-arch-chamber scroll-mt-24 rounded-2xl border border-[#5eead4]/35 p-5 text-white shadow-lg sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="inline-block rounded-full bg-[#ffddb3] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#291800]">
              {architecture.solutionFamily}
            </span>
            <h5
              id="conceptual-arch-heading"
              className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-white sm:text-xl"
            >
              {architecture.title}
            </h5>
            <p className="mt-0.5 text-xs text-[#cbe7e8]">
              {architecture.summary}
            </p>
          </div>
        </div>

        {canvasBody}
      </section>

      {/* Optional Fullscreen Architecture Exploration Modal */}
      {expanded ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="expanded-arch-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041b1e]/85 p-4 backdrop-blur-xs"
        >
          <div className="cb-arch-chamber max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-[#5eead4]/45 p-6 text-white shadow-2xl">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded-full bg-[#ffddb3] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#291800]">
                  Expanded Canvas • {architecture.solutionFamily}
                </span>
                <h5
                  id="expanded-arch-title"
                  className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-white"
                >
                  {architecture.title}
                </h5>
              </div>
            </div>
            {canvasBody}
          </div>
        </div>
      ) : null}
    </>
  );
}
