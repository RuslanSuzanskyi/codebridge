export interface ArticleProps {
  id: number
  title: string
  url: string
  image_url: string
  news_site: string
  summary: string
  published_at: string
  updated_at: string
  featured?: boolean
}

export interface ArticlesResponseArticleProps {
  count: number
  next: string | null
  previous: string | null
  results: ArticleProps[]
}