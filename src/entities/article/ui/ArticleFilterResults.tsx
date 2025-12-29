import Typography from "@mui/material/Typography"
import { useArticleStore } from "../store/articleStore"

export default function ArticleFilterResults() {
  const articles = useArticleStore(state => state.articles)
  const filteredArticles = useArticleStore(state => state.filteredArticles)
  const keywords = useArticleStore(state => state.keywords)

  const count = keywords.length ? filteredArticles.length : articles.length

  return (
    <Typography
      variant="body1"
      color="text.secondary"
      fontWeight={600}
      sx={{ 
        mt: "40px",
      }}
    >
      Results: {count}
    </Typography>
  )
}
