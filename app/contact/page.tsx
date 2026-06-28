import type { Metadata } from "next";
import { Mail, MapPin, Building2 } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui";
import { SocialIcon } from "@/components/SocialIcons";
import { site, socials } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} at ${site.institution}.`,
};

export default function ContactPage() {
  const mapQuery = encodeURIComponent("Neill Hall, Washington State University, Pullman, WA");

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        description="For prospective students, collaborators, and conference organizers — I welcome thoughtful inquiries."
      />

      <Container className="py-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-5">
            <Card hover={false}>
              <ul className="space-y-5">
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-crimson/10 text-crimson dark:text-crimson-light">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50 dark:text-offwhite/50">
                      Email
                    </p>
                    <a
                      href={`mailto:${site.email}`}
                      className="text-charcoal hover:text-crimson dark:text-offwhite dark:hover:text-crimson-light"
                    >
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-crimson/10 text-crimson dark:text-crimson-light">
                    <Building2 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50 dark:text-offwhite/50">
                      Department
                    </p>
                    <p className="text-charcoal dark:text-offwhite">{site.department}</p>
                    <p className="text-sm text-charcoal/60 dark:text-offwhite/60">{site.institution}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-crimson/10 text-crimson dark:text-crimson-light">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50 dark:text-offwhite/50">
                      Office
                    </p>
                    <p className="text-charcoal dark:text-offwhite">{site.office}</p>
                  </div>
                </li>
              </ul>
            </Card>

            <Card hover={false}>
              <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/50 dark:text-offwhite/50">
                Find me online
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-xl border border-warmgray/70 px-3 py-2 text-sm font-medium text-charcoal/80 transition-colors hover:border-crimson hover:text-crimson dark:border-white/15 dark:text-offwhite/80 dark:hover:border-crimson-light dark:hover:text-crimson-light"
                  >
                    <SocialIcon icon={s.icon} className="h-4 w-4" />
                    {s.label}
                  </a>
                ))}
              </div>
            </Card>
          </div>

          <div className="overflow-hidden rounded-2xl border border-warmgray/60 dark:border-white/10">
            <iframe
              title="Campus map — Washington State University, Pullman"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-full min-h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Container>
    </>
  );
}
