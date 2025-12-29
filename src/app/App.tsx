import { BrowserRouter } from "react-router-dom"
import AppRoutes from './routes/routes'
import { ThemeProvider } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"
import { theme } from "./styles/theme/theme"
import SvgSprite from "../shared/ui/SvgSprite"

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <CssBaseline />
        <SvgSprite />
        <AppRoutes />
      </BrowserRouter>  
    </ThemeProvider>
    
  )
}

export default App
