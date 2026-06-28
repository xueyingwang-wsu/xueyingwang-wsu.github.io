"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, FileText, Quote } from "lucide-react";
import type { Publication } from "@/data/publications";
import { Badge } from "./ui";

function AuthorList({ authors }: { authors: string[] }) {
  return (
    <span>
      {authors.map((a, i) => (
        <span key={a}>
          <span className={a.includes("Wang") ? "font-semibold text-charcoal dark:text-offwhite" : ""}>
            {a}
          </span>
          {i < authors.length - 1 ? ", " : ""}
        </span>
      ))}
    </span>
  );
}

export function PublicationCard({ pub }: { pub: Publication }) {
  const [showAbstract, setShowAbstract] = useState(false);
  const [showBibtex, setShowBibtex] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyBibtex() {
    if (!pub.bibtex) return;
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  const doiUrl = pub.doi ? `https://doi.org/${pub.doi}` : pub.url;

  return (
    <article className="rounded-2xl border border-warmgray/60 bg-white/60 p-6 transition-colors hover:border-crimson/40 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-crimson-light/40">
      <div className="flex flex-wrap items-center gap-2">
        <Badge className="border-crimson/30 text-crimson dark:text-crimson-light">{pub.year}</Badge>
        <Badge className="capitalize">{pub.type}</Badge>
        {pub.topics.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>

      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-charcoal dark:text-offwhite">
        {doiUrl ? (
          <a href={doiUrl} target="_blank" rel="noreferrer noopener" className="hover:text-crimson dark:hover:text-crimson-light">
            {pub.title}
          </a>
        ) : (
          pub.title
        )}
      </h3>

      <p className="mt-1.5 text-sm text-charcoal/70 dark:text-offwhite/70">
        <AuthorList authors={pub.authors} />
      </p>
      <p className="mt-0.5 text-sm italic text-charcoal/60 dark:text-offwhite/60">{pub.venue}</p>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        {pub.abstract && (
          <button
            type="button"
            onClick={() => setShowAbstract((v) => !v)}
            className="inline-flex items-center gap-1.5 font-medium text-charcoal/70 transition-colors hover:text-crimson dark:text-offwhite/70 dark:hover:text-crimson-light"
          >
            <Quote className="h-4 w-4" />
            {showAbstract ? "Hide abstract" : "Abstract"}
          </button>
        )}
        {pub.bibtex && (
          <button
            type="button"
            onClick={() => setShowBibtex((v) => !v)}
            className="inline-flex items-center gap-1.5 font-medium text-charcoal/70 transition-colors hover:text-crimson dark:text-offwhite/70 dark:hover:text-crimson-light"
          >
            <FileText className="h-4 w-4" />
            BibTeX
          </button>
        )}
        {doiUrl && (
          <a
            href={doiUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 font-medium text-charcoal/70 transition-colors hover:text-crimson dark:text-offwhite/70 dark:hover:text-crimson-light"
          >
            <ExternalLink className="h-4 w-4" />
            {pub.doi ? "DOI" : "Link"}
          </a>
        )}
      </div>

      {showAbstract && pub.abstract && (
        <p className="mt-4 rounded-xl bg-warmgray/20 p-4 text-sm leading-relaxed text-charcoal/80 dark:bg-white/5 dark:text-offwhite/80">
          {pub.abstract}
        </p>
      )}

      {showBibtex && pub.bibtex && (
        <div className="mt-4">
          <div className="flex items-center justify-between rounded-t-xl bg-charcoal px-4 py-2 dark:bg-black/40">
            <span className="text-xs font-medium uppercase tracking-widest text-offwhite/60">BibTeX</span>
            <button
              type="button"
              onClick={copyBibtex}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-offwhite/80 hover:text-white"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="overflow-x-auto rounded-b-xl bg-charcoal/95 p-4 text-xs leading-relaxed text-offwhite/90 dark:bg-black/30">
            <code>{pub.bibtex}</code>
          </pre>
        </div>
      )}
    </article>
  );
}
