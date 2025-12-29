import Box from "@mui/material/Box"
import type { ArticleProps } from "../../../entities/article/model/types"

interface ArticleHeroProps {
  article: ArticleProps
}

export default function ArticleHero({ article }: ArticleHeroProps) {
  return (
    <Box
      sx={{
        width: '100%',
        height: 245,
        backgroundImage: `url(${article.image_url})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 1,
      }}
    />
  )
}
