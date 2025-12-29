import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import Skeleton from "@mui/material/Skeleton"
import Box from "@mui/material/Box"

export default function ArticleCardSkeleton() {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: "12px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
      }}
    >
      <Skeleton
        variant="rectangular"
        height={180}
        sx={{ borderRadius: "12px 12px 0 0" }}
      />

      <CardContent>
        <Skeleton
          variant="text"
          height={28}
          width="90%"
        />
        <Skeleton
          variant="text"
          height={28}
          width="70%"
        />

        <Box sx={{ mt: 1 }}>
          <Skeleton variant="text" />
          <Skeleton variant="text" width="95%" />
          <Skeleton variant="text" width="80%" />
        </Box>

        <Box sx={{ mt: 2 }}>
          <Skeleton variant="text" width="40%" />
        </Box>
      </CardContent>
    </Card>
  )
}
