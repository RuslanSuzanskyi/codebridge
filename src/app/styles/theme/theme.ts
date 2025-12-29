import { createTheme } from '@mui/material/styles'
import { typography } from './typography'

export const theme = createTheme({
  palette: {
    text: {
      primary: "#000000",
      secondary: "#363636",
    },
  },
  typography,
})
