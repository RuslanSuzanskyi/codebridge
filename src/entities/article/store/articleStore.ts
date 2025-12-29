import { create } from 'zustand'
import type { ArticleProps } from '../model/types'
import { getArticles } from '../api/getArticles'
import { filterArticles } from '../../../shared/lib/article/filterArticle'

interface ArticleStore {
  articles: ArticleProps[]
  filteredArticles: ArticleProps[]
  loading: boolean
  page: number
  hasMore: boolean
  keywords: string[]
  fetchArticles: (page?: number) => Promise<void>
  loadMore: () => void
  setKeywords: (keywords: string[]) => void
}

export const useArticleStore = create<ArticleStore>((set, get) => ({
  articles: [],
  filteredArticles: [],
  loading: true,
  page: 1,
  hasMore: true,
  keywords: [],

  fetchArticles: async (page = 1) => {
    set({ loading: true })
    const pageSize = 20
    try {
      const data = await getArticles(pageSize, page)
      set(state => {
        const newArticles = page === 1 ? data.results : [...state.articles, ...data.results]
        return {
          articles: newArticles,
          filteredArticles: filterArticles(newArticles, state.keywords),
          loading: false,
          hasMore: data.results.length === pageSize,
          page,
        }
      })
    } catch {
      set({ loading: false })
    }
  },

  loadMore: () => {
    const { page, fetchArticles } = get()
    fetchArticles(page + 1)
  },

  setKeywords: (keywords: string[]) => {
    set(state => ({ 
      keywords,
      filteredArticles: filterArticles(state.articles, keywords)
    }))
  },

  resetKeywords: () => set({ keywords: [], filteredArticles: get().articles }),
}))

