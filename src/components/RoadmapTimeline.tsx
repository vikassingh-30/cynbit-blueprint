"use client";

import * as m from "motion/react-m";
import { CalendarRange } from "lucide-react";
import { FADE_UP_ITEM, STAGGER_CONTAINER } from "@/lib/motion/presets";
import type { ImplementationRoadmap } from "@/types/blueprint";
import { useMotionPreference } from "./MotionProvider";

interface RoadmapTimelineProps {
  roadmap: ImplementationRoadmap;
}

export function RoadmapTimeline({ roadmap }: RoadmapTimelineProps) {
  const { prefersReducedMotion } = useMotionPreference();

  return (
    <section
      id="result-roadmap"
      aria-labelledby="roadmap-heading"
      className="scroll-mt-24 rounded-2xl border border-[#bdc9ca]/55 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#774e00]">
            Suggested Implementation Sequence
          </p>
          <h5
            id="roadmap-heading"
            className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-[#181c1d]"
          >
            Personalized Planning Roadmap
          </h5>
          <p className="mt-0.5 text-xs text-[#3e494a]">{roadmap.disclaimer}</p>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-md bg-[#f1f4f4] px-2.5 py-1 text-[11px] font-bold text-[#006067]">
          <CalendarRange className="h-3.5 w-3.5" aria-hidden="true" />
          {roadmap.stages.length} Planning Stages
        </span>
      </div>

      <m.ol
        variants={STAGGER_CONTAINER}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="visible"
        className="relative mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-5"
      >
        {roadmap.stages.map((stage, idx) => (
          <m.li
            key={stage.stageNumber}
            variants={FADE_UP_ITEM}
            className="relative flex flex-col justify-between rounded-xl border border-[#bdc9ca]/55 bg-[#f7fafa] p-4 transition hover:border-[#006067]/55 hover:bg-white"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#006067] font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold text-white">
                  {stage.stageNumber}
                </span>
                {idx < roadmap.stages.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="hidden h-0.5 flex-1 rounded bg-gradient-to-r from-[#006067]/45 to-[#bdc9ca]/40 lg:block"
                  />
                ) : null}
              </div>
              <h6 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-xs font-extrabold text-[#181c1d]">
                {stage.title}
              </h6>
              <p className="mt-1 text-[11px] leading-snug text-[#3e494a]">
                {stage.focus}
              </p>
              <ul className="mt-2.5 list-disc space-y-1 pl-4 text-[11px] text-[#3e494a]">
                {stage.keyTasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </div>

            <p className="mt-3 border-t border-[#bdc9ca]/35 pt-2 text-[10px] font-semibold text-[#006067]">
              Depends on: {stage.dependencies.join(", ")}
            </p>
          </m.li>
        ))}
      </m.ol>
    </section>
  );
}
