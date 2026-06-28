import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { Timeline, type TimelineEntry } from "@/components/Timeline";
import { SectionHeading } from "@/components/ui";
import { site } from "@/data/site";

const timeline: TimelineEntry[] = [
  {
    period: "2019 — Present",
    title: "Professor of Mathematics",
    org: `${site.institution}, Pullman, WA`,
  },
  {
    period: "2013 — 2019",
    title: "Assistant → Associate Professor",
    org: "Washington State University",
  },
  {
    period: "2010 — 2013",
    title: "Visiting Assistant Professor",
    org: "Texas A&M University",
  },
  {
    period: "2009 — 2010",
    title: "Postdoctoral Fellow",
    org: "Statistical and Applied Mathematical Sciences Institute (SAMSI)",
  },
  {
    period: "2002-2009",
    title: "Ph.D in Mathematics",
    org: "Ohio State University",
  },
];

const bio = [
  `${site.name} is a ${site.title.toLowerCase()} in the ${site.department} at ${site.institution}. Her research develops and rigorously analyzes mathematical models of biological systems, with an emphasis on the spread and control of infectious disease across time and space.`,
  "Combining differential equations, dynamical systems theory, and scientific computation, she works to explain how environment, space, and seasonality shape an epidemic — and which interventions are most effective under real-world constraints. She collaborates broadly with epidemiologists and ecologists and is committed to training the next generation of interdisciplinary researchers.",
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <Container className="py-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <section>
            <SectionHeading eyebrow="About" title="A brief introduction" />
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-charcoal/80 dark:text-offwhite/80">
              {bio.map((p, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <p>{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <blockquote className="mt-8 border-l-2 border-crimson pl-5 text-[15px] italic leading-relaxed text-charcoal/70 dark:text-offwhite/70">
                Good mathematical biology begins with a sharp biological question and ends with a
                result that is both rigorous and meaningful. I treat models as instruments of
                understanding — simple enough to analyze, rich enough to capture the mechanism at
                hand.
              </blockquote>
            </Reveal>
          </section>

          <aside>
            <SectionHeading eyebrow="Timeline" title="Academic journey" />
            <div className="mt-6">
              <Timeline entries={timeline} />
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
