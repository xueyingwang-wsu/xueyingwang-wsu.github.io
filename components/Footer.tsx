import Link from "next/link";
import { nav, site, socials } from "@/data/site";
import { Container } from "./Container";
import { SocialIcon } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-warmgray/60 bg-offwhite/60 dark:border-white/10 dark:bg-charcoal">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold text-charcoal dark:text-offwhite">
              {site.name}
            </p>
            <p className="mt-2 max-w-xs text-sm text-charcoal/60 dark:text-offwhite/60">
              {site.title}, {site.department}, {site.institution}.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50 dark:text-offwhite/50">
              Explore
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-charcoal/70 transition-colors hover:text-crimson dark:text-offwhite/70 dark:hover:text-crimson-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50 dark:text-offwhite/50">
              Connect
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={s.label}
                  title={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-warmgray/70 text-charcoal/70 transition-colors hover:border-crimson hover:text-crimson dark:border-white/15 dark:text-offwhite/70 dark:hover:border-crimson-light dark:hover:text-crimson-light"
                >
                  <SocialIcon icon={s.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block text-sm text-charcoal/70 transition-colors hover:text-crimson dark:text-offwhite/70 dark:hover:text-crimson-light"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-warmgray/50 pt-6 text-xs text-charcoal/50 dark:border-white/10 dark:text-offwhite/50">
          © {new Date().getFullYear()} {site.name}. Built with Next.js & Tailwind CSS.
        </div>
      </Container>
    </footer>
  );
}
