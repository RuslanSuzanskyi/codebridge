import Box from "@mui/material/Box"
import ArticleCardBody from "./ArticleCardBody"
import ArticleCardFooter from "./ArticleCardFooter"
import type { ArticleProps } from "../model/types"

interface ArticleCardContentProps {
  article: ArticleProps
}

export default function ArticleCardContent({ article }: ArticleCardContentProps) {
  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      sx={{
        height: '100%',
        flexGrow: 1,
        p: '25px',
      }}
    >
      <Box sx={{ flexGrow: 1 }}>
        <ArticleCardBody article={article} />
      </Box>
      <ArticleCardFooter />
    </Box>
  )
}