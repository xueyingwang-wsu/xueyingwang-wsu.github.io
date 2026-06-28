import type { Metadata } from "next";
import { format } from "date-fns";
import { FileText, Video, MapPin } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui";
import { talks } from "@/data/talks";

export const metadata: Metadata = {
  title: "Talks & Conferences",
  description:
    "Chronological archive of invited talks, plenaries, seminars, and conference presentations, with slides and recordings where available.",
};

const typeColor: Record<string, string> = {
  Plenary: "border-crimson/40 text-crimson dark:text-crimson-light",
  Invited: "border-crimson/40 text-crimson dark:text-crimson-light",
  Contributed: "border-sciblue/40 text-sciblue",
  Seminar: "border-sage/50 text-sage",
  Colloquium: "border-sciblue/40 text-sciblue",
};

export default function TalksPage() {
  const now = new Date();
  const upcoming = talks.filter((t) => new Date(t.date) >= now);
  const past = talks.filter((t) => new Date(t.date) < now);

  return (
    <>
      <PageHeader
        eyebrow="Talks & Conferences"
        title="Speaking & presentations"
        description="A chronological archive of plenaries, invited talks, seminars, and contributed presentations."
      />

      <Container className="py-16">
        {upcoming.length > 0 && (
          <section className="mb-12">
            <h2 className="mb-5 font-display text-xl font-semibold text-charcoal dark:text-offwhite">
              Upcoming
            </h2>
            <div className="space-y-4">
              {upcoming.map((t, i) => (
                <Reveal key={i} delay={i * 0.05}>
                  <TalkRow talk={t} upcoming />
                </Reveal>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="mb-5 font-display text-xl font-semibold text-charcoal dark:text-offwhite">
            Past talks
          </h2>
          <div className="space-y-4">
            {past.map((t, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <TalkRow talk={t} />
              </Reveal>
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}

function TalkRow({ talk, upcoming }: { talk: (typeof talks)[number]; upcoming?: boolean }) {
  return (
    <div
      className={`flex flex-col gap-3 rounded-2xl border bg-white/50 p-5 transition-colors sm:flex-row sm:items-center sm:justify-between dark:bg-white/[0.03] ${
        upcoming
          ? "border-crimson/30"
          : "border-warmgray/60 hover:border-crimson/40 dark:border-white/10 dark:hover:border-crimson-light/40"
      }`}
    >
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className={typeColor[talk.type]}>{talk.type}</Badge>
          <time className="text-xs font-medium text-charcoal/50 dark:text-offwhite/50">
            {format(new Date(talk.date), "MMMM d, yyyy")}
          </time>
        </div>
        <h3 className="mt-2 font-display text-base font-semibold text-charcoal dark:text-offwhite">
          {talk.title}
        </h3>
        <p className="mt-0.5 text-sm text-charcoal/70 dark:text-offwhite/70">{talk.event}</p>
        <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-charcoal/50 dark:text-offwhite/50">
          <MapPin className="h-3.5 w-3.5" />
          {talk.location}
        </p>
      </div>
      <div className="flex shrink-0 gap-3">
        {talk.slides && (
          <a
            href={talk.slides}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-crimson hover:text-crimson-dark dark:text-crimson-light"
          >
            <FileText className="h-4 w-4" /> Slides
          </a>
        )}
        {talk.video && (
          <a
            href={talk.video}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-crimson hover:text-crimson-dark dark:text-crimson-light"
          >
            <Video className="h-4 w-4" /> Video
          </a>
        )}
      </div>
    </div>
  );
}
