import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { Timeline, type TimelineEntry } from "@/components/Timeline";
import { SectionHeading } from "@/components/ui";
import { site } from "@/data/site";

const timeline: TimelineEntry[] = [
  {
    period: "2018 — Present",
    title: "Professor of Mathematics",
    org: `${site.institution}, Pullman, WA`,
    detail: "Leading a research group in mathematical biology and epidemiology.",
  },
  {
    period: "2013 — 2018",
    title: "Assistant → Associate Professor",
    org: "Washington State University",
    detail: "Established a program on spatial epidemic models and dynamical systems.",
  },
  {
    period: "2011 — 2013",
    title: "Postdoctoral Fellow",
    org: "Mathematical Biosciences Institute, Ohio State University",
  },
  {
    period: "2006 — 2011",
    title: "Ph.D. in Applied Mathematics",
    org: "University of Florida",
    detail: "Dissertation on dynamical systems and mathematical epidemiology.",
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
