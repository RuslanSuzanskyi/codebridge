import { api } from "../../../shared/api"
import type { ArticleProps } from "../model/types"

export const getArticleById = async (id: string): Promise<ArticleProps> => {
  const { data } = await api.get<ArticleProps>(`/articles/${id}/`)
  return data
}