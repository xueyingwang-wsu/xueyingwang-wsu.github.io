import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-2.5 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-crimson dark:text-crimson-light">
      <span className="inline-block h-px w-7 bg-crimson dark:bg-crimson-light" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl dark:text-offwhite">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-charcoal/70 dark:text-offwhite/70">
          {description}
        </p>
      )}
    </div>
  );
}

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-warmgray/70 bg-white/50 px-2.5 py-0.5 text-xs font-medium text-charcoal/70 dark:border-white/15 dark:bg-white/5 dark:text-offwhite/70",
        className,
      )}
    >
      {children}
    </span>
  );
}

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  external?: boolean;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  className,
}: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-offwhite dark:focus-visible:ring-offset-charcoal";
  const variants = {
    primary:
      "bg-crimson text-white shadow-sm hover:bg-crimson-dark hover:shadow-md hover:shadow-crimson/20",
    outline:
      "border border-warmgray/80 text-charcoal hover:border-crimson hover:text-crimson dark:border-white/20 dark:text-offwhite dark:hover:border-crimson-light dark:hover:text-crimson-light",
    ghost:
      "text-charcoal/80 hover:text-crimson dark:text-offwhite/80 dark:hover:text-crimson-light",
  } as const;

  const cls = cn(base, variants[variant], className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Card({
  children,
  className,
  hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-warmgray/60 bg-white/60 p-6 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.03]",
        hover &&
          "transition-all duration-300 hover:-translate-y-1 hover:border-crimson/40 hover:shadow-lg hover:shadow-charcoal/5 dark:hover:border-crimson-light/40",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 text-sm font-medium text-crimson transition-colors hover:text-crimson-dark dark:text-crimson-light",
        className,
      )}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
