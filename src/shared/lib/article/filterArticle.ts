import type { ArticleProps } from "../../../entities/article/model/types";

export function filterArticles(articles: ArticleProps[], keywords: string[]): ArticleProps[] {
  if (!keywords.length) return articles;

  return articles
    .map(article => {
      const titleMatches = keywords.filter(k => article.title.toLowerCase().includes(k)).length;
      const summaryMatches = keywords.filter(k => article.summary.toLowerCase().includes(k)).length;

      let priority = 0;
      if (titleMatches > 0) priority = 2;
      else if (summaryMatches > 0) priority = 1;

      return { article, priority, titleMatches, summaryMatches };
    })
    .filter(a => a.priority > 0)
    .sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      if (b.titleMatches !== a.titleMatches) return b.titleMatches - a.titleMatches;
      return b.summaryMatches - a.summaryMatches;
    })
    .map(a => a.article);
}
