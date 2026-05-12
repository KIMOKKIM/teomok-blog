import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Article, ArticleFrontmatter, CategoryId } from "@/types/article";

const articlesDir = path.join(process.cwd(), "content", "articles");

function readArticleFile(filePath: string, raw: string): Article {
  const { data, content } = matter(raw);
  const fm = data as ArticleFrontmatter;
  return {
    title: fm.title,
    slug: fm.slug,
    date: fm.date,
    category: fm.category,
    excerpt: fm.excerpt,
    description: fm.description,
    popular: fm.popular,
    content,
  };
}

export function getArticleSlugsFromFiles(): string[] {
  if (!fs.existsSync(articlesDir)) return [];
  return fs
    .readdirSync(articlesDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => path.basename(f, ".md"));
}

export function getArticleBySlug(slug: string): Article | null {
  const direct = path.join(articlesDir, `${slug}.md`);
  if (fs.existsSync(direct)) {
    const raw = fs.readFileSync(direct, "utf8");
    return readArticleFile(direct, raw);
  }
  if (!fs.existsSync(articlesDir)) return null;
  const files = fs.readdirSync(articlesDir).filter((f) => f.endsWith(".md"));
  for (const file of files) {
    const full = path.join(articlesDir, file);
    const raw = fs.readFileSync(full, "utf8");
    const a = readArticleFile(full, raw);
    if (a.slug === slug) return a;
  }
  return null;
}

export function getAllArticles(): Article[] {
  if (!fs.existsSync(articlesDir)) return [];
  return fs
    .readdirSync(articlesDir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const full = path.join(articlesDir, file);
      const raw = fs.readFileSync(full, "utf8");
      return readArticleFile(full, raw);
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getArticlesByCategory(category: CategoryId): Article[] {
  return getAllArticles().filter((a) => a.category === category);
}

export function getPopularArticles(limit = 5): Article[] {
  const list = getAllArticles().filter((a) => a.popular);
  if (list.length >= limit) return list.slice(0, limit);
  return getAllArticles().slice(0, limit);
}

export function getRelatedArticles(
  slug: string,
  category: CategoryId,
  limit = 3,
): Article[] {
  return getAllArticles()
    .filter((a) => a.slug !== slug && a.category === category)
    .slice(0, limit);
}

export function getAdjacentArticles(slug: string): {
  older: Article | null;
  newer: Article | null;
} {
  const all = getAllArticles();
  const idx = all.findIndex((a) => a.slug === slug);
  if (idx === -1) return { older: null, newer: null };
  return {
    older: idx < all.length - 1 ? all[idx + 1]! : null,
    newer: idx > 0 ? all[idx - 1]! : null,
  };
}

export function getCategorySpotlight(
  category: CategoryId,
  limit = 3,
): Article[] {
  return getArticlesByCategory(category).slice(0, limit);
}
