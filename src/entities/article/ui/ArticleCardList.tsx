import type { ArticleProps } from "../model/types"
import ArticleCard from "./ArticleCard"
import Grid from "@mui/material/Grid"

interface ArticleCardListProps {
  articles: ArticleProps[]
}

export default function ArticleCardList({ articles }: ArticleCardListProps) {
  return (
    <Grid
      container 
      rowSpacing="45px"
      columnSpacing="45px"
      justifyContent="flex-start"
      sx={{ width: '100%', maxWidth: 1290, m: '0 auto' }}
    >
      {articles.map((article) => (
        <Grid
          key={article.id}
          size={{ xs: 12, sm: 6, md: 4 }}
          sx={{ display: 'flex', justifyContent: 'center' }}
        >
          <ArticleCard article={article} />
        </Grid>
      ))}
    </Grid>
  )
}
