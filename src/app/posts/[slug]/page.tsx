import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import { ArticleBody } from "@/components/ArticleBody";
import { ArticleCard } from "@/components/ArticleCard";
import { DisclaimerNote } from "@/components/DisclaimerNote";
import {
  getAdjacentArticles,
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/articles";
import { categories } from "@/lib/categories";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getArticleBySlug(slug);
  if (!post) return { title: "글" };
  const summary = post.description ?? post.excerpt;
  const url = `${siteConfig.url}/posts/${post.slug}`;
  return {
    title: post.title,
    description: summary,
    openGraph: {
      title: post.title,
      description: summary,
      type: "article",
      publishedTime: post.date,
      url,
    },
    twitter: {
      title: post.title,
      description: summary,
    },
    alternates: { canonical: url },
  };
}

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

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getArticleBySlug(slug);
  if (!post) notFound();

  const cat = categories.find((c) => c.id === post.category);
  const related = getRelatedArticles(post.slug, post.category, 3);
  const { older, newer } = getAdjacentArticles(post.slug);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <header>
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {cat ? (
            <Link
              href={`/category/${cat.slug}`}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800 hover:bg-sky-50"
            >
              {cat.name}
            </Link>
          ) : null}
        </div>
        <h1 className="mt-4 text-3xl font-bold leading-snug text-slate-900 sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-700">
          {post.excerpt}
        </p>
      </header>

      <div
        className="mt-10 flex aspect-[16/9] w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100 px-6 text-center"
        role="img"
        aria-label="대표 이미지 영역"
      >
        <span className="text-sm font-medium text-slate-500">대표 이미지 영역</span>
        <span className="mt-1 text-xs text-slate-400">
          추후 글별 대표 이미지를 연결할 수 있습니다.
        </span>
      </div>

      <AdPlaceholder label="광고 영역 (본문 상단)" />

      <ArticleBody content={post.content} />

      <DisclaimerNote />

      <nav
        className="mt-14 grid gap-4 border-t border-slate-200 pt-10 sm:grid-cols-2"
        aria-label="이전·다음 글"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            이전 글
          </p>
          {older ? (
            <Link
              href={`/posts/${older.slug}`}
              className="mt-2 inline-block text-lg font-semibold text-sky-900 hover:underline"
            >
              {older.title}
            </Link>
          ) : (
            <p className="mt-2 text-slate-500">이전 글이 없습니다.</p>
          )}
        </div>
        <div className="sm:text-right">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            다음 글
          </p>
          {newer ? (
            <Link
              href={`/posts/${newer.slug}`}
              className="mt-2 inline-block text-lg font-semibold text-sky-900 hover:underline"
            >
              {newer.title}
            </Link>
          ) : (
            <p className="mt-2 text-slate-500 sm:text-right">다음 글이 없습니다.</p>
          )}
        </div>
      </nav>

      {related.length > 0 ? (
        <section className="mt-16" aria-labelledby="related-heading">
          <h2 id="related-heading" className="text-2xl font-bold text-slate-900">
            관련 글
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
