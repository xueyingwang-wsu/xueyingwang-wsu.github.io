import type { Metadata } from "next";
import { Download } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { Badge, Card, SectionHeading } from "@/components/ui";
import { courses, teachingPhilosophy, studentResources } from "@/data/teaching";

export const metadata: Metadata = {
  title: "Teaching",
  description:
    "Courses, lecture notes, syllabi, and student resources in mathematical biology, dynamical systems, and applied mathematics.",
};

export default function TeachingPage() {
  const current = courses.filter((c) => c.current);
  const past = courses.filter((c) => !c.current);

  return (
    <>
      <PageHeader
        eyebrow="Teaching"
        title="Courses & student resources"
        description="Teaching mathematics as a tool for discovery — pairing rigorous reasoning with concrete questions from the life and physical sciences."
      />

      <Container className="py-16">
        <Card hover={false} className="mb-12 border-crimson/20 bg-crimson/[0.03]">
          <p className="text-xs font-semibold uppercase tracking-widest text-crimson dark:text-crimson-light">
            Teaching philosophy
          </p>
          <p className="mt-3 text-lg leading-relaxed text-charcoal/85 dark:text-offwhite/85">
            {teachingPhilosophy}
          </p>
        </Card>

        {current.length > 0 && (
          <section className="mb-12">
            <SectionHeading eyebrow="This term" title="Current courses" />
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {current.map((c, i) => (
                <Reveal key={c.code} delay={i * 0.06}>
                  <CourseCard course={c} />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <section className="mb-12">
          <SectionHeading eyebrow="Archive" title="Past courses" />
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {past.map((c, i) => (
              <Reveal key={c.code} delay={(i % 2) * 0.06}>
                <CourseCard course={c} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* <section>
          <SectionHeading eyebrow="Support" title="Student resources" />
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {studentResources.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06}>
                <Card className="h-full">
                  <h3 className="font-display text-base font-semibold text-charcoal dark:text-offwhite">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70 dark:text-offwhite/70">
                    {r.body}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </section> */}
      </Container>
    </>
  );
}

function CourseCard({ course }: { course: (typeof courses)[number] }) {
  return (
    <Card className="h-full">
      <div className="flex flex-wrap items-center gap-2">
        <Badge className="border-crimson/30 font-mono text-crimson dark:text-crimson-light">
          {course.code}
        </Badge>
        <Badge>{course.level}</Badge>
        <span className="text-xs text-charcoal/50 dark:text-offwhite/50">{course.term}</span>
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold text-charcoal dark:text-offwhite">
        {course.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-charcoal/70 dark:text-offwhite/70">
        {course.description}
      </p>
      {course.resources && course.resources.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {course.resources.map((r) => (
            <a
              key={r.label}
              href={r.href}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-crimson hover:text-crimson-dark dark:text-crimson-light"
            >
              <Download className="h-4 w-4" />
              {r.label}
            </a>
          ))}
        </div>
      )}
    </Card>
  );
}
