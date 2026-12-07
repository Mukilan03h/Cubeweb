import data from "@/content/articles.json";

export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  author: string;
  role: string;
  image: string;
  readMinutes: number;
  tags: string;
  body: string;
};

export const articles = data as Article[];


export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function summaries() {
  return articles.map(({ body: _b, tags: _t, ...rest }) => rest);
}
