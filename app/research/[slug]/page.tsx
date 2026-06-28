import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { Math } from "@/components/Math";
import { ArrowLink, Card } from "@/components/ui";
import { researchAreas, getResearchArea } from "@/data/research";

export function generateStaticParams() {
  return researchAreas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getResearchArea(slug);
  if (!area) return { title: "Research" };
  return { title: area.title, description: area.summary };
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getResearchArea(slug);
  if (!area) notFound();

  return (
    <>
      <PageHeader eyebrow="Research area" title={area.title} description={area.summary} />

      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-10">
            <section>
              <h2 className="font-display text-2xl font-semibold text-charcoal dark:text-offwhite">
                Overview
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-charcoal/80 dark:text-offwhite/80">
                {area.overview.map((p, i) => (
                  <Reveal key={i} delay={i * 0.05}>
                    <p>{p}</p>
                  </Reveal>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-semibold text-charcoal dark:text-offwhite">
                Key equations
              </h2>
              <div className="mt-4 space-y-4">
                {area.equations.map((eq, i) => (
                  <Reveal key={i} delay={i * 0.05}>
                    <figure className="rounded-2xl border border-warmgray/60 bg-white/50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                      <div className="overflow-x-auto text-charcoal dark:text-offwhite">
                        <Math tex={eq.tex} display />
                      </div>
                      <figcaption className="mt-2 text-center text-xs uppercase tracking-widest text-charcoal/50 dark:text-offwhite/50">
                        {eq.label}
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </section>

            {area.image && (
              <section>
                <h2 className="font-display text-2xl font-semibold text-charcoal dark:text-offwhite">
                  Figures
                </h2>
                <div className="mt-4 overflow-hidden rounded-2xl border border-warmgray/60 dark:border-white/10">
                  {area.image.endsWith(".gif") ? (
                    <img
                      src={area.image}
                      alt={area.imageAlt ?? area.title}
                      className="w-full object-cover"
                    />
                  ) : (
                    <Image
                      src={area.image}
                      alt={area.imageAlt ?? area.title}
                      width={800}
                      height={500}
                      className="w-full object-cover"
                    />
                  )}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-6">
            {area.featuredPublication && (
              <Card hover={false}>
                <p className="text-xs font-semibold uppercase tracking-widest text-crimson dark:text-crimson-light">
                  Featured publication
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80 dark:text-offwhite/80">
                  {area.featuredPublication}
                </p>
                <div className="mt-3">
                  <ArrowLink href="/publications">View all publications</ArrowLink>
                </div>
              </Card>
            )}

            {area.collaborators && area.collaborators.length > 0 && (
              <Card hover={false}>
                <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50 dark:text-offwhite/50">
                  Collaborators
                </p>
                <ul className="mt-2 space-y-1 text-sm text-charcoal/80 dark:text-offwhite/80">
                  {area.collaborators.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </Card>
            )}

            {area.funding && area.funding.length > 0 && (
              <Card hover={false}>
                <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50 dark:text-offwhite/50">
                  Funding
                </p>
                <ul className="mt-2 space-y-1 text-sm text-charcoal/80 dark:text-offwhite/80">
                  {area.funding.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </Card>
            )}

            <div>
              <ArrowLink href="/research">Back to all research</ArrowLink>
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
