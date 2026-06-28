import Link from "next/link";
import Image from "next/image";
import { FileText, Search, Download } from "lucide-react";
import { site, heroStats } from "@/data/site";
import { asset } from "@/lib/utils";
import { Container } from "./Container";
import { HeroBackground } from "./HeroBackground";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
      <HeroBackground />

      <Container className="relative grid w-full items-center gap-12 py-16 lg:grid-cols-2 lg:gap-20">
        {/* ── Left column ── */}
        <div className="animate-fade-up">
          <div className="mb-[1.8rem] inline-flex items-center gap-2 rounded-full border border-crimson/15 bg-crimson/[0.07] px-[0.8rem] py-[0.35rem] font-mono text-[0.7rem] uppercase tracking-[0.14em] text-crimson dark:text-crimson-light">
            <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden>
              <circle cx="4" cy="4" r="3" fill="currentColor" />
            </svg>
            {site.shortTitle} · {site.institution}
          </div>

          <h1 className="mb-[0.4rem] font-display text-[clamp(3rem,6vw,5rem)] font-light leading-[1.05] tracking-tight">
            <span className="block text-charcoal dark:text-offwhite">Xueying</span>
            <em className="block italic text-crimson dark:text-crimson-light">Wang</em>
            <span className="mt-2 block text-[clamp(1.1rem,2.2vw,1.8rem)] font-light tracking-[0.14em]">
              <span className="text-crimson dark:text-crimson-light">王</span>
              <span className="text-charcoal dark:text-offwhite">雪莹</span>
            </span>
          </h1>

          <p className="mb-[0.3rem] text-[0.95rem] text-[#6b6562] dark:text-offwhite/60">
            {site.title}
          </p>
          <p className="mb-[2rem] flex items-center gap-2 text-[0.88rem] text-[#6b6562] dark:text-offwhite/60">
            <span className="inline-block h-px w-[18px] bg-warmgray" />
            {site.department}, {site.institution}
          </p>

          <p className="mb-[2.5rem] max-w-[480px] border-l-2 border-crimson pl-[1.2rem] text-[1.08rem] leading-[1.75] text-[#4a4340] dark:text-offwhite/80">
            {site.tagline}
          </p>

          <div className="flex flex-wrap gap-[0.8rem]">
            <Link
              href="/publications"
              className="inline-flex items-center gap-[0.4rem] rounded-[4px] bg-crimson px-[1.6rem] py-[0.7rem] text-[0.85rem] tracking-[0.03em] text-white transition-all duration-150 hover:-translate-y-px hover:bg-crimson-dark"
            >
              <FileText className="h-3.5 w-3.5" />
              Publications
            </Link>
            <Link
              href="/research"
              className="inline-flex items-center gap-[0.4rem] rounded-[4px] border border-[#e8e2dc] px-[1.4rem] py-[0.7rem] text-[0.85rem] tracking-[0.03em] text-charcoal transition-all duration-150 hover:-translate-y-px hover:border-crimson hover:text-crimson dark:border-white/15 dark:text-offwhite dark:hover:border-crimson-light dark:hover:text-crimson-light"
            >
              <Search className="h-3.5 w-3.5" />
              Research
            </Link>
            <a
              href={site.cv}
              className="inline-flex items-center gap-[0.4rem] rounded-[4px] border border-[#e8e2dc] px-[1.4rem] py-[0.7rem] text-[0.85rem] tracking-[0.03em] text-charcoal transition-all duration-150 hover:-translate-y-px hover:border-crimson hover:text-crimson dark:border-white/15 dark:text-offwhite dark:hover:border-crimson-light dark:hover:text-crimson-light"
            >
              <Download className="h-3.5 w-3.5" />
              CV
            </a>
          </div>
        </div>

        {/* ── Right column: portrait + stats ── */}
        <div className="hidden animate-fade-up justify-center lg:flex [animation-delay:0.15s]">
          <div className="relative h-[400px] w-[340px]">
            <div className="relative h-full w-full overflow-hidden rounded-[2px] bg-[linear-gradient(135deg,#f0ece8_0%,#e8e0d8_100%)] dark:bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0.02)_100%)]">
              <Image
                src={asset("/images/profile.jpg")}
                alt={site.name}
                fill
                priority
                sizes="340px"
                className="object-cover"
              />
            </div>

            {/* Decorative frames (drawn over the corners, as in the mockup) */}
            <div className="pointer-events-none absolute -right-[20px] -top-[20px] h-[160px] w-[160px] rounded-[2px] border border-crimson/15" />
            <div className="pointer-events-none absolute -bottom-[15px] -left-[15px] h-[100px] w-[100px] rounded-[2px] bg-crimson/5" />

            {/* Floating stats card */}
            <div className="absolute -bottom-[24px] -left-[30px] flex gap-[1.8rem] rounded-[6px] border border-[#e8e2dc] bg-white px-[1.2rem] py-[1rem] shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-charcoal">
              {heroStats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display text-[1.8rem] font-medium leading-none text-crimson dark:text-crimson-light">
                    {s.num}
                  </div>
                  <div className="mt-0.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-[#6b6562] dark:text-offwhite/55">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
