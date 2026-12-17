"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight, CheckCircle2, Cpu, FileWarning, Layers, Network } from "lucide-react";
import { useMotionPreference } from "./MotionProvider";

export function StorytellingPipeline() {
  const { prefersReducedMotion } = useMotionPreference();
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const reducedDom =
      prefersReducedMotion ||
      document.documentElement.getAttribute("data-motion") === "reduced";
    if (reducedDom || window.innerWidth < 640) return;

    const root = containerRef.current;
    if (!root) return;

    let cancelled = false;
    let revertFn: (() => void) | undefined;

    const initScroll = async () => {
      const g = (await import("@/lib/motion/gsapConfig")).getGsapWithScrollTrigger();
      if (cancelled || !g || !root) return;

      const ctx = g.gsap.context(() => {
        // Animate heading reveal cleanly (preserve contrast >= 4.5:1 at every scroll position)
        g.gsap.from(".story-head-reveal", {
          y: 22,
          duration: 0.6,
          stagger: 0.09,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: root,
            start: "top 86%",
            once: true,
          },
        });

        // Scroll-scrubbed connector spine line drawing vertically as user scrolls
        const spine = root.querySelector<SVGPathElement>(".story-spine-path");
        if (spine && typeof spine.getTotalLength === "function") {
          const len = spine.getTotalLength();
          g.gsap.set(spine, { strokeDasharray: len, strokeDashoffset: len });
          g.gsap.to(spine, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".story-stages-grid",
              start: "top 82%",
              end: "bottom 70%",
              scrub: 0.5,
            },
          });
        }

        // Opposing horizontal directional stage entrances + depth lift
        const leftStages = root.querySelectorAll(".story-stage-left");
        leftStages.forEach((el) => {
          g.gsap.from(el, {
            x: -34,
            y: 18,
            scale: 0.97,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        const rightStages = root.querySelectorAll(".story-stage-right");
        rightStages.forEach((el) => {
          g.gsap.from(el, {
            x: 34,
            y: 18,
            scale: 0.97,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        // Parallax background grid drift
        g.gsap.to(".story-parallax-layer", {
          y: -36,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }, root);

      revertFn = () => ctx.revert();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          void initScroll();
        }
      },
      { rootMargin: "260px" }
    );
    observer.observe(root);

    return () => {
      cancelled = true;
      observer.disconnect();
      revertFn?.();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="scroll-story"
      ref={containerRef}
      aria-labelledby="story-heading"
      className="no-print relative overflow-hidden border-b border-[#bdc9ca]/55 bg-[#eef3f3]"
    >
      {/* Subtle Parallax Blueprint Backdrop */}
      <div
        aria-hidden="true"
        className="story-parallax-layer cb-blueprint-grid pointer-events-none absolute -inset-y-12 inset-x-0 opacity-85"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="story-head-reveal inline-flex items-center gap-1.5 rounded-full border border-[#006067]/25 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#006067]">
              Scroll Transformation Sequence
            </span>
            <h2
              id="story-heading"
              className="story-head-reveal mt-3 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold tracking-tight text-[#181c1d] sm:text-3xl"
            >
              From scattered inquiry to engineered system blueprint
            </h2>
            <p className="story-head-reveal mt-2 text-sm leading-relaxed text-[#3e494a]">
              Scroll to watch how unstructured buyer messages assemble into structured requirements, rule-verified Cynbit offerings, and a conditional solution architecture.
            </p>
          </div>

          <a
            href="#blueprint-builder"
            className="story-head-reveal inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#006067] bg-white px-4 py-2 text-xs font-bold text-[#006067] shadow-2xs transition hover:bg-[#006067] hover:text-white"
          >
            Jump directly to Interactive Workspace
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Connected 4-Stage Scroll Storytelling Sequence */}
        <div className="story-stages-grid relative mt-10">
          {/* Desktop Vertical SVG Conduit Spine (animated with ScrollTrigger) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-1/2 hidden w-12 -translate-x-1/2 lg:block"
          >
            <svg viewBox="0 0 48 560" className="h-full w-full" preserveAspectRatio="none">
              <path
                d="M 24 0 L 24 560"
                fill="none"
                stroke="rgba(0, 96, 103, 0.16)"
                strokeWidth="3"
              />
              <path
                d="M 24 0 L 24 560"
                fill="none"
                stroke="#006067"
                strokeWidth="3.5"
                strokeLinecap="round"
                className="story-spine-path"
              />
            </svg>
          </div>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-8">
            {/* Stage 1 (Left): Unstructured Business Inquiry */}
            <article className="story-stage-left rounded-3xl border border-[#774e00]/25 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffddb3]/75 px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#291800]">
                  <FileWarning className="h-3.5 w-3.5" aria-hidden="true" />
                  Stage 01 • Unstructured Inquiry
                </span>
                <span className="font-mono text-[11px] font-bold text-[#774e00]">
                  14% structured rubric coverage
                </span>
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-[#181c1d]">
                Ambiguous free-text inquiry arrives without product context
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#3e494a]">
                Generic contact forms capture one open textbox — forcing sales engineers to chase scale, manual tools, and originating intent across follow-up calls.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  '"Looking for AI automation"',
                  "No product context kept",
                  "Unknown PDF volume",
                  "Missing tech baseline",
                ].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-dashed border-[#774e00]/40 bg-[#ffddb3]/25 px-2.5 py-1 text-[11px] font-semibold text-[#291800]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </article>

            {/* Stage 2 (Right): Organized Requirements */}
            <article className="story-stage-right rounded-3xl border border-[#006067]/30 bg-white p-5 shadow-sm sm:p-6 lg:mt-10">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f2f3] px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#006067]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Stage 02 • Structured Discovery
                </span>
                <span className="font-mono text-[11px] font-bold text-[#006067]">
                  Adaptive Pruning
                </span>
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-[#181c1d]">
                Plain-language goals filter out irrelevant questions automatically
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#3e494a]">
                URL context (<code>?service=</code>, <code>?product=</code>) pre-configures Step 1, while adaptive branching reveals only matching operational constraints with safe &quot;Unknown&quot; options.
              </p>
              <div className="mt-4 space-y-2">
                {[
                  "Goal: Eliminate manual PDF & invoice entry",
                  "Baseline: Shared spreadsheets & inbox routing",
                  "Excluded: Irrelevant property & voice branches",
                ].map((line) => (
                  <div
                    key={line}
                    className="flex items-center gap-2 rounded-lg bg-[#f4f7f7] px-3 py-1.5 text-[11px] font-semibold text-[#181c1d]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#006067]" aria-hidden="true" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </article>

            {/* Stage 3 (Left): Recommendation Engine */}
            <article className="story-stage-left rounded-3xl border border-[#006067]/35 bg-[#041b1e] p-5 text-white shadow-md sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#006067] px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#5eead4]">
                  <Cpu className="h-3.5 w-3.5 text-[#ffddb3]" aria-hidden="true" />
                  Stage 03 • Deterministic Engine
                </span>
                <span className="font-mono text-[11px] font-bold text-[#ffddb3]">
                  Zero External AI APIs
                </span>
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-white">
                Explainable rule weights score 12 services &amp; 3 SaaS platforms
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#cbe7e8]">
                Auditable weights combine objectives, bottlenecks, starting maturity, and industry alignment — returning grounded matches or an insufficient-information safeguard.
              </p>
              <div className="mt-4 space-y-2">
                {[
                  { label: "LLM Automation", score: "92%", w: "92%" },
                  { label: "AI Stack Integration", score: "68%", w: "68%" },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1 text-[11px]">
                    <div className="flex justify-between font-bold">
                      <span className="text-white">{bar.label}</span>
                      <span className="text-[#ffddb3]">{bar.score} rule fit</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-white/15">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#5eead4] to-[#ffddb3]"
                        style={{ width: bar.w }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* Stage 4 (Right): Conceptual Solution Architecture */}
            <article className="story-stage-right rounded-3xl border border-[#5eead4]/40 bg-[#06282c] p-5 text-white shadow-md sm:p-6 lg:mt-10">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffddb3] px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-[#291800]">
                  <Network className="h-3.5 w-3.5" aria-hidden="true" />
                  Stage 04 • Conceptual Blueprint
                </span>
                <span className="font-mono text-[11px] font-bold text-[#5eead4]">
                  Exportable &amp; PII-Free
                </span>
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-white">
                Conditional architecture, roadmap &amp; INR capacity model assemble
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#cbe7e8]">
                Every generated brief includes clickable workflow nodes, exception guardrails, a 5-stage implementation plan, and clean Markdown / JSON / Print outputs.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-bold">
                {["01 Intake", "02 Extract", "03 Escalation", "04 Sync"].map(
                  (node, idx, arr) => (
                    <span key={node} className="inline-flex items-center gap-1.5">
                      <span className="rounded-lg border border-[#5eead4]/40 bg-[#041b1e] px-2.5 py-1 font-mono text-white">
                        {node}
                      </span>
                      {idx < arr.length - 1 ? (
                        <ArrowRight
                          className="h-3 w-3 text-[#ffddb3]"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  )
                )}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
