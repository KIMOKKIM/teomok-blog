import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { getArticlesByCategory } from "@/lib/articles";
import { categories, getCategoryBySlug, isCategorySlug } from "@/lib/categories";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return { title: "카테고리" };
  return {
    title: `${cat.name} 글 모음`,
    description: `${cat.name} 관련 글을 모았습니다. ${cat.description} ${siteConfig.name}.`,
    openGraph: {
      title: `${cat.name} | ${siteConfig.name}`,
      description: cat.description,
      url: `${siteConfig.url}/category/${cat.slug}`,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  if (!isCategorySlug(slug)) notFound();
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();
  const posts = getArticlesByCategory(cat.id);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl border-b border-slate-200 pb-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-800">
          카테고리
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
          {cat.name}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-700">
          {cat.description}
        </p>
      </header>
      <section className="mt-12" aria-label={`${cat.name} 글 목록`}>
        {posts.length === 0 ? (
          <p className="text-slate-600">아직 이 카테고리에 등록된 글이 없습니다.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
