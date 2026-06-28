"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import { Search, X } from "lucide-react";
import { publications, allTopics, allYears } from "@/data/publications";
import { cn } from "@/lib/utils";
import { PublicationCard } from "./PublicationCard";

export function PublicationsExplorer() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [year, setYear] = useState<number | null>(null);

  const fuse = useMemo(
    () =>
      new Fuse(publications, {
        keys: ["title", "authors", "venue", "topics", "abstract"],
        threshold: 0.38,
        ignoreLocation: true,
      }),
    [],
  );

  const results = useMemo(() => {
    let list = query.trim() ? fuse.search(query).map((r) => r.item) : publications;
    if (topic) list = list.filter((p) => p.topics.includes(topic));
    if (year) list = list.filter((p) => p.year === year);
    // Keep newest first when not search-ranked.
    if (!query.trim()) list = [...list].sort((a, b) => b.year - a.year);
    return list;
  }, [query, topic, year, fuse]);

  const hasFilters = Boolean(query || topic || year);

  return (
    <div>
      <div className="rounded-2xl border border-warmgray/60 bg-white/50 p-4 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40 dark:text-offwhite/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, author, journal, or keyword…"
            aria-label="Search publications"
            className="w-full rounded-xl border border-warmgray/70 bg-offwhite/80 py-2.5 pl-10 pr-4 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-crimson focus:outline-none focus:ring-1 focus:ring-crimson dark:border-white/15 dark:bg-charcoal/60 dark:text-offwhite dark:placeholder:text-offwhite/40"
          />
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
          <FilterGroup label="Topic">
            <Chip active={topic === null} onClick={() => setTopic(null)}>
              All
            </Chip>
            {allTopics.map((t) => (
              <Chip key={t} active={topic === t} onClick={() => setTopic(t)}>
                {t}
              </Chip>
            ))}
          </FilterGroup>

          <FilterGroup label="Year">
            <Chip active={year === null} onClick={() => setYear(null)}>
              All
            </Chip>
            {allYears.map((y) => (
              <Chip key={y} active={year === y} onClick={() => setYear(y)}>
                {y}
              </Chip>
            ))}
          </FilterGroup>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-charcoal/60 dark:text-offwhite/60">
          {results.length} {results.length === 1 ? "publication" : "publications"}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTopic(null);
              setYear(null);
            }}
            className="inline-flex items-center gap-1 text-sm font-medium text-crimson hover:text-crimson-dark dark:text-crimson-light"
          >
            <X className="h-3.5 w-3.5" /> Clear filters
          </button>
        )}
      </div>

      <div className="mt-4 space-y-4">
        {results.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-warmgray/70 p-10 text-center text-sm text-charcoal/60 dark:border-white/15 dark:text-offwhite/60">
            No publications match your filters.
          </p>
        ) : (
          results.map((pub) => <PublicationCard key={pub.id} pub={pub} />)
        )}
      </div>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col gap-2">
      <span className="text-xs font-semibold uppercase tracking-widest text-charcoal/50 dark:text-offwhite/50">
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-3 py-1 text-xs font-medium transition-colors",
        active
          ? "bg-crimson text-white"
          : "border border-warmgray/70 text-charcoal/70 hover:border-crimson hover:text-crimson dark:border-white/15 dark:text-offwhite/70 dark:hover:border-crimson-light dark:hover:text-crimson-light",
      )}
    >
      {children}
    </button>
  );
}
