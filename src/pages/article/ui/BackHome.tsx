import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import { useNavigate } from "react-router-dom"
import Icon from "../../../shared/ui/Icon"

export default function BackToHome() {
  const navigate = useNavigate()

  return (
    <Box
      display="inline-flex"
      alignItems="center"
      gap={1}
      sx={{
        ml: { xs: '10px', md: '93px' },
        cursor: 'pointer'
      }}
      onClick={() => navigate('/')}
    >
      <Icon
        name="icon-arrow"
        size={12}
        color="text.secondary"
        style={{ transform: 'rotate(180deg)' }}
      />
      <Typography variant="body1" color="text.secondary" fontWeight={700}>
        Back to homepage
      </Typography>
    </Box>
  )
}
