import Link from "next/link";
import type { Article } from "@/types/article";
import { categories } from "@/lib/categories";

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function ArticleCard({ article }: { article: Article }) {
  const cat = categories.find((c) => c.id === article.category);
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-200 hover:shadow-md">
      <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <time dateTime={article.date}>{formatDate(article.date)}</time>
        {cat ? (
          <Link
            href={`/category/${cat.slug}`}
            className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 hover:bg-sky-50 hover:text-sky-900"
          >
            {cat.name}
          </Link>
        ) : null}
      </div>
      <h2 className="text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
        <Link
          href={`/posts/${article.slug}`}
          className="hover:text-sky-800 hover:underline hover:underline-offset-2"
        >
          {article.title}
        </Link>
      </h2>
      <p className="mt-3 line-clamp-3 flex-1 text-base text-slate-600">
        {article.excerpt}
      </p>
      <div className="mt-4">
        <Link
          href={`/posts/${article.slug}`}
          className="text-sm font-semibold text-sky-800 underline-offset-2 hover:underline"
        >
          글 읽기 →
        </Link>
      </div>
    </article>
  );
}
