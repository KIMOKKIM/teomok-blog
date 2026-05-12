import type { Metadata } from "next";
import Link from "next/link";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import { ArticleCard } from "@/components/ArticleCard";
import {
  getAllArticles,
  getCategorySpotlight,
  getPopularArticles,
} from "@/lib/articles";
import { categories } from "@/lib/categories";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "홈",
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteConfig.name} – ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
  },
};

export default function HomePage() {
  const latest = getAllArticles().slice(0, 6);
  const popular = getPopularArticles(4);

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-sky-800">
            {siteConfig.name} 블로그
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            경제, 금융, 보험, N잡, 취업 정보를 한곳에서
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-700">
            실생활에 필요한 돈과 일의 정보를 쉽고 현실적으로 정리합니다. 빠르게
            바뀌는 시장 속에서도 가계와 커리어 결정에 도움이 되는 관점을
            공유합니다.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/category/economy"
              className="inline-flex items-center rounded-lg bg-sky-800 px-5 py-3 text-base font-semibold text-white shadow-sm hover:bg-sky-900"
            >
              경제 글 둘러보기
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-base font-semibold text-slate-800 hover:bg-slate-50"
            >
              사이트 소개
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <AdPlaceholder />

        <section className="mt-6" aria-labelledby="latest-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2
              id="latest-heading"
              className="text-2xl font-bold text-slate-900"
            >
              최신 글
            </h2>
            <p className="text-sm text-slate-600">최근에 정리한 글입니다.</p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latest.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>

        <section className="mt-20" aria-labelledby="category-picks-heading">
          <h2
            id="category-picks-heading"
            className="text-2xl font-bold text-slate-900"
          >
            카테고리별 추천 글
          </h2>
          <p className="mt-2 text-slate-600">
            주제별로 대표 글을 모았습니다. 카테고리 페이지에서 더 많은 글을 볼 수
            있습니다.
          </p>
          <div className="mt-10 space-y-16">
            {categories.map((cat) => {
              const picks = getCategorySpotlight(cat.id, 3);
              return (
                <div key={cat.id}>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-xl font-semibold text-slate-900">
                      {cat.name}
                    </h3>
                    <Link
                      href={`/category/${cat.slug}`}
                      className="text-sm font-semibold text-sky-800 hover:underline"
                    >
                      {cat.name} 전체 보기 →
                    </Link>
                  </div>
                  <p className="mt-2 max-w-3xl text-sm text-slate-600">
                    {cat.description}
                  </p>
                  <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {picks.map((a) => (
                      <ArticleCard key={a.slug} article={a} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-20" aria-labelledby="popular-heading">
          <h2
            id="popular-heading"
            className="text-2xl font-bold text-slate-900"
          >
            인기 글
          </h2>
          <p className="mt-2 text-slate-600">
            독자 관심이 높은 주제 위주로 선별했습니다.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {popular.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
