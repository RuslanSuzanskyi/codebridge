import { useParams } from "react-router-dom"
import Wrapper from "../../shared/ui/Wrapper"
import Box from "@mui/material/Box"
import ArticleHero from "./ui/ArticleHero"
import ArticleContent from "./ui/ArticleContent"
import BackToHome from "./ui/BackHome"
import { useArticleById } from "../../entities/article/model/hooks/useArticleById"

export default function Article() {
  const { id } = useParams<{ id: string }>()
  const { article, loading } = useArticleById(id);

  if (loading) return <p>Loading...</p>;
  if (!article) return <p>Article not found</p>
 
  return (
    <Box sx={{ position: 'relative', width: '100%' }}>
      <ArticleHero article={article} />
      <Wrapper>
        <Box sx={{ position: 'relative', zIndex: 2, pt: '150px', pb: 5 }}>
          <ArticleContent article={article} />
        </Box>
        <BackToHome />
      </Wrapper>
    </Box>
  )
}