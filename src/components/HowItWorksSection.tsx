import { FileDown, GitBranch, ShieldCheck } from "lucide-react";

const HOW_IT_WORKS_STEPS = [
  {
    icon: GitBranch,
    title: "1. Adaptive Scoping",
    description:
      "Starts with business goals instead of technical jargon, adapts Step 2 follow-up questions dynamically, and lets unsure visitors choose 'Not sure yet'.",
  },
  {
    icon: ShieldCheck,
    title: "2. Deterministic Matching",
    description:
      "Scores verified Cynbit services and proprietary SaaS products (TenantEase, Revio, Cynbit Studio) with transparent matched factors — zero paid AI APIs or invented prices.",
  },
  {
    icon: FileDown,
    title: "3. Structured Brief & Safe Demo",
    description:
      "Outputs downloadable .md and .json project briefs without PII, while preserving a fast 5-field Quick Inquiry path validated safely on the server.",
  },
] as const;

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="no-print scroll-mt-20 rounded-3xl bg-[#006067] p-6 text-white shadow-xs sm:p-8"
    >
      <p className="text-xs font-bold uppercase tracking-wider text-[#ffddb3]">
        How Cynbit Blueprint Works
      </p>
      <h2
        id="how-it-works-heading"
        className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold sm:text-2xl"
      >
        Structured discovery without blocking fast inquiries
      </h2>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {HOW_IT_WORKS_STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.title}
              className="rounded-2xl border border-white/15 bg-white/10 p-5"
            >
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-[#ffddb3]">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-sm font-bold">
                {step.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
