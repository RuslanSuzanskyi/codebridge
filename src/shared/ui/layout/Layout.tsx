import Box from "@mui/material/Box"
import { Outlet } from "react-router-dom"

export default function Layout() {
  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <Box component="main" flexGrow={1}>
        <Outlet />
      </Box>
    </Box>
  );
}
