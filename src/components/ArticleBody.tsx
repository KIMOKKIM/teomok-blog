import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const components: Components = {
  h2: ({ children }) => (
    <h2 className="mt-12 scroll-mt-24 text-2xl font-bold text-slate-900 first:mt-0">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 scroll-mt-24 text-xl font-semibold text-slate-900">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mt-5 text-lg leading-[1.85] text-slate-800">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mt-5 list-disc space-y-2 pl-6 text-lg leading-relaxed text-slate-800">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-5 list-decimal space-y-2 pl-6 text-lg leading-relaxed text-slate-800">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-slate-900">{children}</strong>
  ),
  a: ({ href, children }) => (
    <a
      className="font-medium text-sky-800 underline underline-offset-2 hover:text-sky-900"
      href={href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mt-5 border-l-4 border-sky-200 bg-sky-50/60 py-2 pl-4 pr-2 text-slate-800">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-10 border-slate-200" />,
};

export function ArticleBody({ content }: { content: string }) {
  return (
    <div className="article-md max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
