import Grid from "@mui/material/Grid"
import ArticleCardSkeleton from "./ArticleCardSkeleton"

interface Props {
  count?: number
}

export default function ArticleCardSkeletonList({ count = 6 }: Props) {
  return (
    <Grid 
      container 
      rowSpacing="45px"
      columnSpacing="45px"
      justifyContent="flex-start"
      sx={{ width: '100%', maxWidth: 1290, m: '0 auto' }}
    >
      {Array.from({ length: count }).map((_, i) => (
        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={i}>
          <ArticleCardSkeleton />
        </Grid>
      ))}
    </Grid>
  )
}
