import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

/**
 * Render markdown (with GitHub-flavored syntax and KaTeX math) into styled HTML.
 * Used for blog posts. Runs at build time during static export.
 */
export function MarkdownContent({ source }: { source: string }) {
  return (
    <div className="prose-academic">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[[rehypeKatex, { strict: false }]]}
      >
        {source}
      </ReactMarkdown>
    </div>
  );
}
