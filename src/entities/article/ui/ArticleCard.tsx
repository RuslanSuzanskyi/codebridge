import Card from "@mui/material/Card"
import ArticleCardHeader from "./ArticleCardHeader"
import type { ArticleProps } from "../model/types"
import ArticleCardContent from "./ArticleCardContent"
import CardActionArea from "@mui/material/CardActionArea"
import { useNavigate } from "react-router-dom"

interface ArticleCardProps {
  article: ArticleProps
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/article/${article.id}`)
  }

  return (
    <Card 
      sx={{ 
        width: '100%',
        height: 540,
        maxHeight: '100%',
        borderRadius: '5px',
        border: 1,
        borderColor: "#EAEAEA",
        boxShadow: "0px 0px 24px 0px rgba(0, 0, 0, 0.05)"
      }}
    >
      <CardActionArea 
        onClick={handleClick}
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }}
      >
        <ArticleCardHeader article={article} />
        <ArticleCardContent article={article} />
      </CardActionArea>
    </Card>
  )
}