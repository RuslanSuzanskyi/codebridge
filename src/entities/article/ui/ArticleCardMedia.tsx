import type { ArticleProps } from '../model/types'
import CardMedia from '@mui/material/CardMedia'

interface ArticleCardMediaProps {
  article: ArticleProps
}

export default function ArticleCardMedia({ article }: ArticleCardMediaProps) {
  return (
    <CardMedia
      component="img"
      image={article.image_url}
      alt={article.title}
      sx={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        borderTopLeftRadius: '5px',
        borderTopRightRadius: '5px',
      }}
    />
  )
}