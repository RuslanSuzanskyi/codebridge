import Typography from "@mui/material/Typography"
import type { ArticleProps } from "../model/types"
import { formatDateWithOrdinal } from "../../../shared/lib/date/formatDate"
import Box from "@mui/material/Box"
import Icon from "../../../shared/ui/Icon"
import { useArticleStore } from "../store/articleStore"
import { highlightText } from "../../../shared/lib/text/highlight"

interface ArticleCardBodyProps {
  article: ArticleProps
}

export default function ArticleCardBody({ article }: ArticleCardBodyProps) {
  const keywords = useArticleStore(state => state.keywords)

  return (
    <>
      <Box 
        display="flex" 
        alignItems="center" 
        gap={1} 
        color="text.secondary" 
        mb="24px"
      >
        <Icon name="icon-calendar" size={16} />
        <Typography
          variant="caption"
          color="text.secondary"
        >
          {formatDateWithOrdinal(article.published_at)}
        </Typography>
      </Box>
    
      <Typography
        color="text.secondary"
        variant="h3"
        mb="20px"
        sx={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          height: '58px', 
          lineHeight: '29px',
        }}
      >
        {highlightText(article.title, keywords)}
      </Typography>
      <Typography
        variant="body1"
        color="text.secondary"
      >
        {highlightText(article.summary, keywords, 100)}
      </Typography>
    </>
    
  )
}