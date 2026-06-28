import Link from "next/link";
import { format } from "date-fns";
import { news } from "@/data/news";
import { Badge } from "./ui";
import { Reveal } from "./Reveal";

const tagColor: Record<string, string> = {
  Paper: "border-sciblue/40 text-sciblue",
  Grant: "border-sage/50 text-sage",
  Talk: "border-crimson/40 text-crimson dark:text-crimson-light",
  Award: "border-crimson/40 text-crimson dark:text-crimson-light",
  Student: "border-sage/50 text-sage",
  Conference: "border-sciblue/40 text-sciblue",
};

export function NewsFeed({ limit }: { limit?: number }) {
  const items = limit ? news.slice(0, limit) : news;
  return (
    <ul className="space-y-3">
      {items.map((item, i) => {
        const inner = (
          <div className="flex gap-4 rounded-2xl border border-warmgray/60 bg-white/50 p-5 transition-colors hover:border-crimson/40 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-crimson-light/40">
            <time className="hidden shrink-0 text-sm font-medium text-charcoal/50 sm:block dark:text-offwhite/50">
              {format(new Date(item.date), "MMM d, yyyy")}
            </time>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {item.tag && <Badge className={tagColor[item.tag]}>{item.tag}</Badge>}
                <span className="text-xs text-charcoal/50 sm:hidden dark:text-offwhite/50">
                  {format(new Date(item.date), "MMM d, yyyy")}
                </span>
              </div>
              <h3 className="mt-1.5 font-medium text-charcoal dark:text-offwhite">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-charcoal/65 dark:text-offwhite/65">
                {item.body}
              </p>
            </div>
          </div>
        );
        return (
          <li key={i}>
            <Reveal delay={i * 0.04}>
              {item.href ? <Link href={item.href}>{inner}</Link> : inner}
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
