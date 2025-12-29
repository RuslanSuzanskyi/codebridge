import { useEffect } from "react"
import ArticleCardList from "../../entities/article/ui/ArticleCardList"
import Wrapper from "../../shared/ui/Wrapper"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import { useArticleStore } from "../../entities/article/store/articleStore"
import Header from "./ui/Header"
import Divider from "@mui/material/Divider"
import ArticleCardSkeletonList from "../../entities/article/ui/ArticleCardSkeletonList"

export default function Home() {
  const { filteredArticles, loading, hasMore, fetchArticles, loadMore } = useArticleStore()

  useEffect(() => {
    fetchArticles(1)
  }, [fetchArticles])

  if (loading && filteredArticles.length === 0) return <ArticleCardSkeletonList count={12} />

  return (
    <Wrapper>
      <Header />
      <Divider 
        sx={{
          mt: '4px',
          mb: '45px'
        }}
      />
      <ArticleCardList articles={filteredArticles} />
      {hasMore && (
        <Box textAlign="center" my={4}>
          <Button variant="contained" onClick={loadMore} disabled={loading}>
            {loading ? "Loading..." : "Load more"}
          </Button>
        </Box>
      )}
    </Wrapper>
  )
}
