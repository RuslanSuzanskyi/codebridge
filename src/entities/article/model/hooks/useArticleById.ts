import { useEffect, useState } from 'react'
import { getArticleById } from '../../api/getArticleById'
import type { ArticleProps } from '../types'

export function useArticleById(id?: string) {
  const [article, setArticle] = useState<ArticleProps | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<unknown>(null)

  useEffect(() => {
    if (!id) return

    setLoading(true)
    setError(null)

    getArticleById(id)
      .then(data => setArticle(data))
      .catch(err => setError(err))
      .finally(() => setLoading(false))
  }, [id])

  return {
    article,
    loading,
    error,
  }
}