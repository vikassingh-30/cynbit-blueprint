"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, Info, ShieldAlert } from "lucide-react";
import type { ConceptualArchitecture } from "@/types/blueprint";

interface ArchitectureDiagramProps {
  architecture: ConceptualArchitecture;
}

export function ArchitectureDiagram({
  architecture,
}: ArchitectureDiagramProps) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(
    architecture.nodes[0]?.id ?? ""
  );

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

  const activeNode =
    architecture.nodes.find((n) => n.id === selectedNodeId) ??
    architecture.nodes[0]!;

  return (
    <section
      aria-labelledby="conceptual-arch-heading"
      className="cb-blueprint-grid rounded-2xl border border-[#bdc9ca]/60 bg-[#f7fafa] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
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
          <p className="mt-0.5 text-xs text-[#3e494a]">{architecture.summary}</p>
        </div>

        <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-[#006067] ring-1 ring-[#006067]/20">
          Select any node to inspect
        </span>
      </div>

      {/* Responsive Interactive Node Flow */}
      <div
        role="group"
        aria-label="Interactive conceptual architecture nodes"
        className="mt-5 flex flex-col items-stretch gap-2 lg:flex-row lg:items-center"
      >
        {architecture.nodes.map((node, index) => {
          const isSelected = activeNode.id === node.id;
          return (
            <div
              key={node.id}
              className="flex flex-1 flex-col items-center gap-2 lg:flex-row"
            >
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedNodeId(node.id)}
                className={`min-h-[76px] w-full flex-1 cursor-pointer rounded-xl border p-3 text-left transition ${
                  isSelected
                    ? "border-[#006067] bg-[#006067] text-white shadow-sm"
                    : "border-[#bdc9ca] bg-white text-[#181c1d] hover:border-[#006067]"
                }`}
              >
                <span
                  className={`block text-[10px] font-bold uppercase tracking-wider ${
                    isSelected ? "text-[#ffddb3]" : "text-[#006067]"
                  }`}
                >
                  {node.stageLabel}
                </span>
                <span className="mt-1 block font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold leading-snug">
                  {node.title}
                </span>
              </button>

              {index < architecture.nodes.length - 1 ? (
                <>
                  <ArrowDown
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#006067] lg:hidden"
                  />
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden h-4 w-4 shrink-0 text-[#006067] lg:block"
                  />
                </>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Node Inspector Card */}
      <div
        role="region"
        aria-live="polite"
        aria-label={`Details for ${activeNode.title}`}
        className="mt-4 rounded-xl border border-[#006067]/25 bg-white p-4"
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
            <span className="rounded bg-[#ffddb3]/70 px-2 py-0.5 text-[10px] font-bold text-[#291800]">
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
      </div>

      {/* Accessible Textual Equivalent & Advisory Label */}
      <div className="mt-3 flex items-start gap-2 text-[11px] text-[#3e494a]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#006067]" aria-hidden="true" />
        <div>
          <p className="font-semibold text-[#181c1d]">{architecture.label}</p>
          <p className="mt-0.5">
            <strong>Text flow:</strong> {architecture.linearFlowSummary}
          </p>
        </div>
      </div>
    </section>
  );
}
