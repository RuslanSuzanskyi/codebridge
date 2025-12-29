import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Icon from "../../../shared/ui/Icon"

export default function ArticleCardFooter() {
  return (
    <Box 
      display="flex" 
      alignItems="center"
      gap={1} 
      mt={2}
    >
      <Typography
        variant="body1"
        color="text.secondary"
        fontWeight={700}
      >
        Read more
      </Typography>
      <Icon name="icon-arrow" size={12} color="text.secondary" />
    </Box>
  )
}