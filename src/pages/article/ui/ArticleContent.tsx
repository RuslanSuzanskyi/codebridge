import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import type { ArticleProps } from "../../../entities/article/model/types"

interface ArticleContentProps {
  article: ArticleProps
}

export default function ArticleContent({ article }: ArticleContentProps) {
  return (
    <Box
      sx={{
        backgroundColor: 'white',
        borderRadius: '5px',
        border: 1,
        borderColor: "#EAEAEA",
        boxShadow: "0px 0px 24px 0px rgba(0, 0, 0, 0.05)",
        pt: { xs: '25px', md: '35px' },
        px: { xs: '15px', sm: '30px', md: '75px' },
        pb: { xs: '30px', md: '50px' }
      }}
    >
      <Typography variant="h2" mb="50px" color="text.secondary" textAlign="center">
        {article.title}
      </Typography>
      <Typography 
        variant="body1"
        sx={{ hyphens: 'auto', textAlign: 'justify' }}
      >
        {article.summary}
      </Typography>
    </Box>
  )
}
