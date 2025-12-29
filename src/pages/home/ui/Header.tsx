import Box from "@mui/material/Box";
import ArticleFilter from "../../../entities/article/ui/ArticleFilter";
import Typography from "@mui/material/Typography";
import ArticleFilterResults from "../../../entities/article/ui/ArticleFilterResults";

export default function Header() {
  return (
    <Box
      sx={{
        mt: "50px"
      }}
    >
      <Typography variant="h1" color="text.secondary" fontWeight={600} mb="10px">
        Filter by keywords
      </Typography>
      <ArticleFilter />
      <ArticleFilterResults />
    </Box>
  )
}