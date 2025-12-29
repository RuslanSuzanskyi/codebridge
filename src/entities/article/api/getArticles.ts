import { api } from "../../../shared/api"
import type { ArticlesResponseArticleProps } from "../model/types"

export const getArticles = async (limit = 10, page = 1) => {
  const offset = (page - 1) * limit
  const { data } = await api.get<ArticlesResponseArticleProps>(
    '/articles/',
    {
      params: {
        limit,
        offset
      },
    }
  )

  return data
}