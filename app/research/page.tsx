import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { ResearchIcon } from "@/components/ResearchIcon";
import { ArrowLink } from "@/components/ui";
import { Math } from "@/components/Math";
import { researchAreas } from "@/data/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research areas spanning mathematical epidemiology, reaction–diffusion systems, dynamical systems, stochastic modeling, networks, and computation.",
};

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Mathematics for living systems"
        description="My group studies how biological populations change across time and space — from the threshold that decides whether an epidemic takes hold to the spatial waves that carry it across a landscape."
      />

      <Container className="py-16">
        <div className="grid gap-6 sm:grid-cols-2">
          {researchAreas.map((area, i) => (
            <Reveal key={area.slug} delay={(i % 2) * 0.06}>
              <Link
                href={`/research/${area.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-warmgray/60 bg-white/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-crimson/40 hover:shadow-lg hover:shadow-charcoal/5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-crimson-light/40"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-crimson/10 text-crimson transition-colors group-hover:bg-crimson group-hover:text-white dark:text-crimson-light">
                  <ResearchIcon icon={area.icon} className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold text-charcoal dark:text-offwhite">
                  {area.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/70 dark:text-offwhite/70">
                  {area.summary}
                </p>
                {area.equations[0] && (
                  <div className="mt-4 overflow-x-auto rounded-lg bg-warmgray/20 px-3 py-2 text-charcoal/80 dark:bg-white/5 dark:text-offwhite/80">
                    <Math tex={area.equations[0].tex} />
                  </div>
                )}
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-crimson dark:text-crimson-light">
                  Learn more
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* <div className="mt-12 rounded-2xl border border-warmgray/60 bg-gradient-to-br from-sciblue/5 to-sage/5 p-8 dark:border-white/10">
          <h2 className="font-display text-xl font-semibold text-charcoal dark:text-offwhite">
            Interactive visualizations
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal/70 dark:text-offwhite/70">
            Detailed topic pages are designed to host interactive figures — phase portraits,
            travelling-wave simulations, and network diagrams built with D3.js and Plotly. These can
            be added incrementally as research outputs mature.
          </p>
          <div className="mt-4">
            <ArrowLink href="/research/mathematical-epidemiology">
              See an example topic page
            </ArrowLink>
          </div>
        </div> */}
      </Container>
    </>
  );
}
