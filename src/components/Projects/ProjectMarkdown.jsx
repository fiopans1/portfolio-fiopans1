import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";

const components = {
  h1: ({ node: _node, ...props }) => (
    <h2
      className="mb-4 mt-10 font-display text-2xl font-semibold tracking-[-0.03em] text-foreground first:mt-0"
      {...props}
    />
  ),
  h2: ({ node: _node, ...props }) => (
    <h2
      className="mb-3 mt-9 border-t border-border pt-7 font-display text-xl font-semibold tracking-[-0.02em] text-foreground first:mt-0 first:border-t-0 first:pt-0"
      {...props}
    />
  ),
  h3: ({ node: _node, ...props }) => (
    <h3
      className="mb-2 mt-6 font-display text-base font-semibold text-foreground"
      {...props}
    />
  ),
  p: ({ node: _node, ...props }) => (
    <p
      className="my-4 text-[15px] leading-7 text-muted-foreground first:mt-0 last:mb-0"
      {...props}
    />
  ),
  ul: ({ node: _node, ...props }) => (
    <ul
      className="my-4 list-disc space-y-2 pl-5 text-[15px] leading-7 text-muted-foreground marker:text-primary"
      {...props}
    />
  ),
  ol: ({ node: _node, ...props }) => (
    <ol
      className="my-4 list-decimal space-y-2 pl-5 text-[15px] leading-7 text-muted-foreground marker:text-primary"
      {...props}
    />
  ),
  li: ({ node: _node, ...props }) => <li className="pl-1" {...props} />,
  strong: ({ node: _node, ...props }) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  a: ({ node: _node, ...props }) => (
    <a
      className="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      target="_blank"
      rel="noreferrer"
      {...props}
    />
  ),
  blockquote: ({ node: _node, ...props }) => (
    <blockquote
      className="my-6 border-l-2 border-primary/40 pl-5 text-[15px] italic leading-7 text-muted-foreground"
      {...props}
    />
  ),
  code: ({ node: _node, className, children, ...props }) => {
    const isBlock =
      className?.includes("language-") || String(children).includes("\n");

    return (
      <code
        className={cn(
          "font-mono",
          isBlock
            ? "text-inherit"
            : "rounded bg-secondary px-1.5 py-0.5 text-[0.85em] text-foreground",
          className,
        )}
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: ({ node: _node, ...props }) => (
    <pre
      className="my-6 overflow-x-auto rounded-lg bg-night p-4 text-sm leading-6 text-paper"
      {...props}
    />
  ),
  hr: ({ node: _node, ...props }) => <hr className="my-8 border-border" {...props} />,
};

export function ProjectMarkdown({ content }) {
  return (
    <div className="project-markdown">
      <ReactMarkdown components={components}>{content}</ReactMarkdown>
    </div>
  );
}

export default ProjectMarkdown;
