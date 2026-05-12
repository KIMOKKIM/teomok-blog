export type CategoryId =
  | "economy"
  | "insurance"
  | "finance"
  | "investment"
  | "sidejob"
  | "recruiting";

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  date: string;
  category: CategoryId;
  excerpt: string;
  description?: string;
  popular?: boolean;
}

export interface Article extends ArticleFrontmatter {
  content: string;
}
