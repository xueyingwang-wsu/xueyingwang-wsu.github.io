import { Reveal } from "./Reveal";

export type TimelineEntry = {
  period: string;
  title: string;
  org: string;
  detail?: string;
};

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="relative ml-3 border-l border-warmgray/70 dark:border-white/15">
      {entries.map((e, i) => (
        <li key={i} className="relative pb-10 pl-8 last:pb-0">
          <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 border-crimson bg-offwhite dark:bg-charcoal" />
          <Reveal delay={i * 0.05}>
            <p className="text-xs font-semibold uppercase tracking-widest text-crimson dark:text-crimson-light">
              {e.period}
            </p>
            <h3 className="mt-1 font-display text-lg font-semibold text-charcoal dark:text-offwhite">
              {e.title}
            </h3>
            <p className="text-sm text-charcoal/70 dark:text-offwhite/70">{e.org}</p>
            {e.detail && (
              <p className="mt-1 text-sm text-charcoal/60 dark:text-offwhite/60">{e.detail}</p>
            )}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
