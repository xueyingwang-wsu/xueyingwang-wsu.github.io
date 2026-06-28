"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile drawer on route change.
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b backdrop-blur-md transition-shadow",
        scrolled
          ? "border-warmgray/60 bg-offwhite/80 shadow-sm dark:border-white/10 dark:bg-charcoal/80"
          : "border-transparent bg-offwhite/60 dark:bg-charcoal/60",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-baseline gap-2">
          <span className="font-display text-lg font-semibold tracking-tight text-charcoal dark:text-offwhite">
            {site.name}
          </span>
          <span className="hidden text-xs font-medium uppercase tracking-widest text-crimson sm:inline">
            {site.shortTitle}
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "text-crimson dark:text-crimson-light"
                  : "text-charcoal/70 hover:text-crimson dark:text-offwhite/70 dark:hover:text-crimson-light",
              )}
            >
              {item.label}
            </Link>
          ))}
          <span className="mx-1 h-6 w-px bg-warmgray/70 dark:bg-white/10" />
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-warmgray/70 text-charcoal dark:border-white/15 dark:text-offwhite"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          "overflow-hidden border-t border-warmgray/60 bg-offwhite/95 transition-[max-height] duration-300 ease-in-out lg:hidden dark:border-white/10 dark:bg-charcoal/95",
          open ? "max-h-96" : "max-h-0 border-t-transparent",
        )}
      >
        <div className="flex flex-col gap-1 px-5 py-3">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-3 text-base font-medium transition-colors",
                isActive(item.href)
                  ? "bg-crimson/10 text-crimson dark:text-crimson-light"
                  : "text-charcoal/80 hover:bg-warmgray/30 dark:text-offwhite/80 dark:hover:bg-white/5",
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
