
import { getCollection } from "astro:content";

export const ARTICLE_CATEGORIES = {
  career: "Career & Professional Growth",
  warehouse: "Warehouse Automation & Technology",
  integration: "System Integration & Digitalisation",
  knowledge: "Knowledge & Insights",
  life: "Life & Personal Development",
};

export async function getArticlesByCategory(
  category: string,
  limit = 3
) {
  const articles = await getCollection("articles");

  return articles
    .filter(
      (article) =>
        !article.data.draft &&
        article.data.category === category
    )
    .sort(
      (a, b) =>
        b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
    )
    .slice(0, limit);
}
