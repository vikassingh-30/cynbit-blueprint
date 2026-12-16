import { BlueprintWorkspace } from "@/components/BlueprintWorkspace";
import { ContextEntryStrip } from "@/components/ContextEntryStrip";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { Navbar } from "@/components/Navbar";
import { parseBlueprintSearchParams } from "@/lib/validation/blueprint";

export const dynamic = "force-dynamic";

interface HomePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const resolvedParams = await searchParams;
  const parsedContext = parseBlueprintSearchParams(resolvedParams);
  const contextSyncKey = JSON.stringify(parsedContext);

  return (
    <div className="min-h-screen bg-[#f7fafa]">
      <Navbar />

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6 sm:py-10">
        {/* Compact Hero: ensures The Blueprint builder sits immediately in view */}
        <section className="rounded-3xl border border-[#bdc9ca]/40 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center rounded-full bg-[#ffddb3] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#291800]">
              The Blueprint — Discovery Upgrade Prototype
            </span>
            <span className="text-xs font-semibold text-[#3e494a]">
              12 Grounded Services • 3 Proprietary SaaS Products
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl font-[family-name:var(--font-plus-jakarta)] text-3xl font-extrabold tracking-tight text-[#181c1d] sm:text-4xl">
            Turn vague inquiries into{" "}
            <span className="text-[#006067]">
              explainable project blueprints.
            </span>
          </h1>

          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#3e494a] sm:text-base">
            An optional 4-step project discovery experience built for
            Cynbit&apos;s <strong className="text-[#181c1d]">The Blueprint</strong>{" "}
            contact flow — with deterministic service/product recommendations,
            downloadable briefs, and a preserved Quick Inquiry mode.
          </p>
        </section>

        {/* Core Interactive Builder */}
        <BlueprintWorkspace
          key={contextSyncKey}
          initialContext={parsedContext}
        />

        {/* Interactive Entry Context Demo */}
        <ContextEntryStrip />

        {/* Concise Architecture Overview */}
        <HowItWorksSection />
      </main>

      <footer className="border-t border-[#bdc9ca]/40 bg-white px-4 py-6 text-center text-xs text-[#3e494a] sm:px-6">
        <p className="font-semibold text-[#181c1d]">
          Cynbit Blueprint — Full Stack Developer Intern Technical Assessment
          Prototype
        </p>
        <p className="mt-1">
          Independent prototype inspired by{" "}
          <span className="font-semibold">cynbit.in</span>. Not an official
          Cynbit Technologies service; no inquiries are stored or transmitted.
        </p>
      </footer>
    </div>
  );
}
