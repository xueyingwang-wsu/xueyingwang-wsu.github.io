import katex from "katex";
import { cn } from "@/lib/utils";

/**
 * Render a LaTeX expression to HTML at build time with KaTeX.
 * Works in server components (static export friendly — no client JS needed).
 */
export function Math({
  tex,
  display = false,
  className,
}: {
  tex: string;
  display?: boolean;
  className?: string;
}) {
  const html = katex.renderToString(tex, {
    displayMode: display,
    throwOnError: false,
    strict: false,
  });

  return (
    <span
      className={cn(display && "block overflow-x-auto py-1", className)}
      // KaTeX output is trusted, build-time generated markup.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
