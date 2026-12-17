import nextDynamic from "next/dynamic";
import Link from "next/link";
import { ArchitecturalHero } from "@/components/ArchitecturalHero";
import { BlueprintWorkspace } from "@/components/BlueprintWorkspace";
import { Navbar } from "@/components/Navbar";
import { parseBlueprintSearchParams } from "@/lib/validation/blueprint";

const StorytellingPipeline = nextDynamic(() =>
  import("@/components/StorytellingPipeline").then(
    (mod) => mod.StorytellingPipeline
  )
);
const InteractiveBentoShowcase = nextDynamic(() =>
  import("@/components/InteractiveBentoShowcase").then(
    (mod) => mod.InteractiveBentoShowcase
  )
);
const ContextEntryStrip = nextDynamic(() =>
  import("@/components/ContextEntryStrip").then(
    (mod) => mod.ContextEntryStrip
  )
);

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

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* Band 1: Full-Bleed Dark 3D Architectural Cosmos Hero */}
        <ArchitecturalHero />

        {/* Band 2: Scroll-Driven Storytelling Transformation Sequence */}
        <StorytellingPipeline />

        {/* Band 3: Atelier Discovery Workspace & Printable Solution Brief */}
        <section className="cb-blueprint-grid border-b border-[#bdc9ca]/55 bg-[#f4f7f7] py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <BlueprintWorkspace
              key={contextSyncKey}
              initialContext={parsedContext}
            />
          </div>
        </section>

        {/* Band 4: Full-Bleed Dark-Teal Interactive Bento Capabilities */}
        <InteractiveBentoShowcase />

        {/* Band 5: Context-Aware Entry Simulation */}
        <ContextEntryStrip />
      </main>

      <footer className="no-print border-t border-[#0f5f66]/40 bg-[#041b1e] px-4 py-8 text-center text-xs text-[#cbe7e8] sm:px-6">
        <div className="mx-auto max-w-6xl">
          <p className="font-[family-name:var(--font-plus-jakarta)] text-sm font-extrabold text-white">
            Cynbit Blueprint — Full Stack Developer Intern Technical Assessment Prototype
          </p>
          <p className="mt-2">
            Independent prototype inspired by{" "}
            <span className="font-semibold text-[#ffddb3]">cynbit.in</span>. Not
            an official Cynbit Technologies service: temporary stateless API
            validation runs per request, simulated inquiries never transmit to
            Cynbit or write to a server database, and optional browser drafts
            persist non-sensitive choices only.{" "}
            <Link
              href="/api/health"
              className="font-semibold text-[#5eead4] underline hover:text-white"
            >
              API Health
            </Link>{" "}
            •{" "}
            <Link
              href="/evaluation"
              prefetch={false}
              className="font-semibold text-[#5eead4] underline hover:text-white"
            >
              Methodology &amp; Evaluation
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
