# Xueying Wang — Academic Website

A modern, accessible, statically-exported academic personal website for
Professor Xueying Wang (Mathematical Biology, Washington State University).

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**,
**Framer Motion**, and **KaTeX**, and designed to deploy to **GitHub Pages**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # static export to ./out
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## Project structure

```
app/                 App Router pages (home, about, research, publications, …)
  research/[slug]/   Per-topic research detail pages (statically generated)
  blog/[slug]/       Markdown blog posts (statically generated)
components/          Reusable UI + feature components
content/blog/        Blog posts as Markdown with frontmatter (+ KaTeX math)
data/                Site config & content (publications, talks, people, …)
lib/                 Utilities (cn, asset paths, blog loader)
public/              Static assets (.nojekyll for GitHub Pages)
.github/workflows/   GitHub Actions deploy pipeline
```

## Editing content

Most content lives in plain TypeScript data files — no rebuild knowledge needed:

- **Profile / nav / socials** — `data/site.ts`
- **Publications** — `data/publications.ts` (title, authors, DOI, BibTeX, abstract)
- **Research areas** — `data/research.ts` (summary, equations in LaTeX)
- **Talks** — `data/talks.ts`
- **Teaching** — `data/teaching.ts`
- **Students & collaborators** — `data/people.ts`
- **News** — `data/news.ts`
- **Blog posts** — add a Markdown file to `content/blog/` with frontmatter
  (`title`, `date`, `excerpt`, `tags`). Inline `$math$` and display `$$math$$`
  are rendered with KaTeX.

## Deployment (GitHub Pages)

1. Push this repository to GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main` — the workflow in `.github/workflows/deploy.yml` builds the
   static export and deploys it.

### Project page vs. user page

- **User/organization page** (`https://<user>.github.io`) or a **custom domain**:
  no base path needed — leave `NEXT_PUBLIC_BASE_PATH` unset.
- **Project page** (`https://<user>.github.io/<repo>`): the workflow sets
  `NEXT_PUBLIC_BASE_PATH` automatically from `actions/configure-pages`.

For a custom domain, add a `public/CNAME` file containing the domain and set
`site.url` in `data/site.ts`.

## Accessibility & performance

- Semantic HTML, skip-to-content link, keyboard-focus styles.
- `prefers-reduced-motion` disables animations.
- Dark/light mode with no flash-of-incorrect-theme.
- Math and most content rendered at build time (static, fast, SEO-friendly).
- `sitemap.xml`, `robots.txt`, Open Graph tags, and JSON-LD Person schema.

## Customization notes

- **Colors** — WSU-inspired palette in `tailwind.config.ts`.
- **Fonts** — Space Grotesk (display), Inter (body), JetBrains Mono (code),
  loaded via `next/font`.
- **Portrait** — replace the abstract SVG in `components/Hero.tsx` with a real
  photo (`next/image`, `unoptimized` is already configured for export).
