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
  dotColor: string;
} {
  const lower = stageLabel.toLowerCase();
  if (lower.includes("escalation") || lower.includes("governance")) {
    return {
      tagClass: "bg-[#ffddb3] text-[#291800]",
      dotColor: "#986400",
    };
  }
  if (lower.includes("guardrail") || lower.includes("security")) {
    return {
      tagClass: "bg-[#e6e9e9] text-[#181c1d]",
      dotColor: "#181c1d",
    };
  }
  if (lower.includes("delivery") || lower.includes("action")) {
    return {
      tagClass: "bg-[#00454a] text-white",
      dotColor: "#00454a",
    };
  }
  return {
    tagClass: "bg-[#e6f2f3] text-[#006067]",
    dotColor: "#006067",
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
      <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-[#bdc9ca]/40 pb-3">
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#3e494a]">
          <span className="inline-flex items-center gap-1 rounded bg-white px-2.5 py-1 text-[#006067] ring-1 ring-[#006067]/20">
            Select any node to inspect ({architecture.nodes.length} active stages)
          </span>
          <span className="hidden sm:inline">
            • Upstream &amp; downstream connections highlight automatically
          </span>
        </div>

        <div
          role="group"
          aria-label="Architecture canvas controls"
          className="inline-flex items-center gap-1 rounded-xl border border-[#bdc9ca]/65 bg-white p-1"
        >
          <button
            type="button"
            onClick={() => setZoomPercent((z) => Math.max(85, z - 10))}
            disabled={zoomPercent <= 85}
            aria-label="Zoom out architecture diagram"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#181c1d] transition hover:bg-[#f1f4f4] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoomPercent(100)}
            aria-label={`${zoomPercent}% — Reset zoom to fit view`}
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg px-2 font-mono text-[11px] font-bold text-[#006067] transition hover:bg-[#f1f4f4]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            {zoomPercent}%
          </button>
          <button
            type="button"
            onClick={() => setZoomPercent((z) => Math.min(120, z + 10))}
            disabled={zoomPercent >= 120}
            aria-label="Zoom in architecture diagram"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#181c1d] transition hover:bg-[#f1f4f4] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="mx-0.5 h-4 w-px bg-[#bdc9ca]/60" />
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-pressed={expanded}
            aria-label={
              expanded
                ? "Close fullscreen architecture diagram"
                : "Expand architecture diagram fullscreen"
            }
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold text-[#181c1d] transition hover:bg-[#e6f2f3] hover:text-[#006067]"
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

      {/* Responsive Interactive Architecture Grid + Animated Edge Routing */}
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
            const isAdjacent =
              Math.abs(index - activeIndex) === 1;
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
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  transition={SPRING_TACTILE}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`relative min-h-[86px] w-full flex-1 cursor-pointer rounded-xl border p-3.5 text-left transition-colors ${
                    isSelected
                      ? "border-[#006067] bg-[#006067] text-white shadow-md ring-2 ring-[#006067]/25"
                      : isAdjacent
                        ? "border-[#006067]/55 bg-white text-[#181c1d] shadow-xs"
                        : "border-[#bdc9ca] bg-white text-[#181c1d] hover:border-[#006067]"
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
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#006067]">
                        Linked
                      </span>
                    ) : null}
                  </div>
                  <span className="mt-1.5 block font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold leading-snug">
                    {node.title}
                  </span>
                </m.button>

                {index < architecture.nodes.length - 1 ? (
                  <>
                    <ArrowDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 lg:hidden ${
                        isConnectedEdge ? "text-[#006067]" : "text-[#bdc9ca]"
                      }`}
                    />
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 36 20"
                      className="hidden h-5 w-8 shrink-0 lg:block"
                    >
                      <path
                        d="M 2 10 L 29 10"
                        fill="none"
                        stroke={isConnectedEdge ? "#006067" : "#94a3b8"}
                        strokeWidth={isConnectedEdge ? "2" : "1.5"}
                        className={isConnectedEdge ? "cb-flow-path" : undefined}
                      />
                      <path
                        d="M 25 5 L 33 10 L 25 15"
                        fill="none"
                        stroke={isConnectedEdge ? "#006067" : "#94a3b8"}
                        strokeWidth={isConnectedEdge ? "2" : "1.5"}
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
        transition={{ duration: 0.2 }}
        role="region"
        aria-live="polite"
        aria-label={`Details for ${activeNode.title}`}
        className="rounded-xl border border-[#006067]/25 bg-white p-4 shadow-2xs"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#bdc9ca]/30 pb-2.5">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#006067]">
              Selected Node • {activeNode.stageLabel}
            </span>
            <h6 className="font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold text-[#181c1d]">
              {activeNode.title}
            </h6>
          </div>
          {activeNode.conditionalReason ? (
            <span className="rounded bg-[#ffddb3]/80 px-2.5 py-0.5 text-[10px] font-bold text-[#291800]">
              {activeNode.conditionalReason}
            </span>
          ) : null}
        </div>

        <dl className="mt-3 grid gap-3 text-xs sm:grid-cols-2">
          <div>
            <dt className="font-bold text-[#181c1d]">Purpose</dt>
            <dd className="mt-0.5 text-[#3e494a]">{activeNode.purpose}</dd>
          </div>
          <div>
            <dt className="font-bold text-[#181c1d]">Proposed Role</dt>
            <dd className="mt-0.5 text-[#3e494a]">{activeNode.role}</dd>
          </div>
          <div>
            <dt className="font-bold text-[#181c1d]">Relevant Requirement</dt>
            <dd className="mt-0.5 text-[#3e494a]">
              {activeNode.relevantRequirement}
            </dd>
          </div>
          <div>
            <dt className="font-bold text-[#181c1d]">
              Dependencies &amp; Assumptions
            </dt>
            <dd className="mt-0.5 text-[#3e494a]">
              {[...activeNode.dependencies, ...activeNode.assumptions].join(
                " • "
              )}
            </dd>
          </div>
        </dl>
      </m.div>

      {/* Accessible Textual Equivalent & Advisory Label */}
      <div className="flex items-start gap-2 text-[11px] text-[#3e494a]">
        <Info
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#006067]"
          aria-hidden="true"
        />
        <div>
          <p className="font-semibold text-[#181c1d]">{architecture.label}</p>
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
        className="cb-blueprint-grid scroll-mt-24 rounded-2xl border border-[#bdc9ca]/60 bg-[#f7fafa] p-5 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="inline-block rounded bg-[#ffddb3] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#291800]">
              {architecture.solutionFamily}
            </span>
            <h5
              id="conceptual-arch-heading"
              className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-[#181c1d]"
            >
              {architecture.title}
            </h5>
            <p className="mt-0.5 text-xs text-[#3e494a]">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06282c]/75 p-4 backdrop-blur-xs"
        >
          <div className="cb-blueprint-grid max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-3xl border border-[#006067] bg-[#f7fafa] p-6 shadow-2xl">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="inline-block rounded bg-[#ffddb3] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#291800]">
                  Expanded Canvas • {architecture.solutionFamily}
                </span>
                <h5
                  id="expanded-arch-title"
                  className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-[#181c1d]"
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
