"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { useMotionPreference } from "./MotionProvider";

const CONTEXT_ENTRY_DEMOS = [
  {
    href: "/?service=autonomous-agents#blueprint-builder",
    kindLabel: "AI Service",
    title: "Autonomous Agents",
    description:
      "Pre-fills lead coordination discovery via ?service=autonomous-agents",
  },
  {
    href: "/?service=cloud-infrastructure#blueprint-builder",
    kindLabel: "Cloud Service",
    title: "Cloud Infrastructure",
    description:
      "Pre-fills AWS/Azure scaling discovery via ?service=cloud-infrastructure",
  },
  {
    href: "/?product=tenantease#blueprint-builder",
    kindLabel: "SaaS Product",
    title: "TenantEase",
    description: "Preserves TenantEase context via ?product=tenantease",
  },
  {
    href: "/?product=revio#blueprint-builder",
    kindLabel: "SaaS Product",
    title: "Revio",
    description: "Preserves Revio reputation context via ?product=revio",
  },
  {
    href: "/?service=llm-automation&mode=quick#blueprint-builder",
    kindLabel: "Quick Mode + Context",
    title: "LLM Automation (Quick)",
    description: "Opens Quick Inquiry with carried LLM Automation context",
  },
  {
    href: "/?service=unknown-demo#blueprint-builder",
    kindLabel: "Resilience Demo",
    title: "Invalid URL Fallback",
    description:
      "Demonstrates graceful handling of malformed ?service= parameters",
  },
] as const;

export function ContextEntryStrip() {
  const { prefersReducedMotion } = useMotionPreference();
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const reducedDom =
      prefersReducedMotion ||
      document.documentElement.getAttribute("data-motion") === "reduced";
    if (reducedDom || window.innerWidth < 640) return;

    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let revertFn: (() => void) | undefined;

    const initScroll = async () => {
      const g = (await import("@/lib/motion/gsapConfig")).getGsapWithScrollTrigger();
      if (cancelled || !g || !root) return;

      const ctx = g.gsap.context(() => {
        g.gsap.from(".context-entry-card", {
          y: 22,
          scale: 0.98,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
            once: true,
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
      id="context-entry"
      ref={rootRef}
      aria-labelledby="context-entry-heading"
      className="no-print cb-blueprint-grid scroll-mt-20 border-b border-[#bdc9ca]/50 bg-[#f7fafa]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffddb3]/70 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#291800]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              Proposed Integration Behavior
            </span>
            <h2
              id="context-entry-heading"
              className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-2xl font-extrabold text-[#181c1d] sm:text-3xl"
            >
              Context-Aware Entry Simulation
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#3e494a]">
              On <span className="font-semibold">cynbit.in</span>, links from{" "}
              <code>/products</code> and <code>/contact</code> currently drop
              which offering a visitor clicked. Try these simulated entry links
              to verify URL context carryover:
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CONTEXT_ENTRY_DEMOS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="context-entry-card cb-spotlight-card group flex min-h-[44px] flex-col justify-between rounded-2xl border border-[#bdc9ca]/65 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[#006067]"
            >
              <div>
                <span className="inline-block rounded-full bg-[#e6f2f3] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#006067]">
                  {item.kindLabel}
                </span>
                <h3 className="mt-2.5 font-[family-name:var(--font-plus-jakarta)] text-base font-extrabold text-[#181c1d] group-hover:text-[#006067]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#3e494a]">
                  {item.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#006067]">
                Launch with context
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
