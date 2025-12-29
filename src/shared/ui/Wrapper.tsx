import Container from "@mui/material/Container";
import type { ReactNode } from "react";

interface PageWrapperProps {
  children: ReactNode
}

export default function Wrapper({ children }: PageWrapperProps) {
  return (
    <Container
      maxWidth={false}
      sx={{
        maxWidth: 1338,
        width: "100%",
      }}
    >
      {children}
    </Container>
  )
}