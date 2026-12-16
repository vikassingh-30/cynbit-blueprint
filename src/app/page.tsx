import Link from "next/link";
import { ArchitecturalHero } from "@/components/ArchitecturalHero";
import { BlueprintWorkspace } from "@/components/BlueprintWorkspace";
import { ContextEntryStrip } from "@/components/ContextEntryStrip";
import { InteractiveBentoShowcase } from "@/components/InteractiveBentoShowcase";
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

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-6xl space-y-8 px-4 py-6 focus:outline-none sm:px-6 sm:py-8"
      >
        <ArchitecturalHero />

        {/* Core Interactive Builder + Printable Blueprint Report */}
        <BlueprintWorkspace
          key={contextSyncKey}
          initialContext={parsedContext}
        />

        {/* Interactive Feature Showcase Bento */}
        <InteractiveBentoShowcase />

        {/* Interactive Entry Context Demo */}
        <ContextEntryStrip />
      </main>

      <footer className="no-print border-t border-[#bdc9ca]/40 bg-white px-4 py-6 text-center text-xs text-[#3e494a] sm:px-6">
        <p className="font-semibold text-[#181c1d]">
          Cynbit Blueprint — Full Stack Developer Intern Technical Assessment
          Prototype
        </p>
        <p className="mt-1">
          Independent prototype inspired by{" "}
          <span className="font-semibold">cynbit.in</span>. Not an official
          Cynbit Technologies service; no inquiries are stored or transmitted.{" "}
          <Link href="/api/health" className="font-semibold text-[#006067] underline">
            API Health
          </Link>{" "}
          •{" "}
          <Link href="/evaluation" prefetch={false} className="font-semibold text-[#006067] underline">
            Methodology &amp; Evaluation
          </Link>
        </p>
      </footer>
    </div>
  );
}
