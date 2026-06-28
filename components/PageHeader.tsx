import { Container } from "./Container";
import { Eyebrow } from "./ui";
import { Reveal } from "./Reveal";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative border-b border-warmgray/50 bg-grid dark:border-white/10">
      <Container className="py-16 sm:py-20">
        <Reveal>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl dark:text-offwhite">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-charcoal/70 dark:text-offwhite/70">
              {description}
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
