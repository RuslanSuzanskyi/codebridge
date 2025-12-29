import ArticleCardMedia from "./ArticleCardMedia"
import type { ArticleProps } from "../model/types"
import Box from "@mui/material/Box"

interface ArticleCardHeaderProps {
  article: ArticleProps
}

export default function ArticleCardHeader({ article }: ArticleCardHeaderProps) {
  return (
    <Box 
      sx={{
        minHeight: 217,
        height: 217,
        width: '100%', 
        overflow: 'hidden'
      }}
    >
      <ArticleCardMedia article={article} />
    </Box>
  )
}