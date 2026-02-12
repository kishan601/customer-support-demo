import React from "react";
import { Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Container,
  
} from "@mui/material";
import SidebarNav from "./SidebarNav";
import RightPanel from "./RightPanel";

export default function Layout({ children }) {
  return (
    <Box>
      <AppBar
          position="sticky"
          elevation={1}
          sx={{
            backgroundColor: "background.paper",
            borderBottom: "1px solid rgba(0,0,0,0.06)",
          }}
      >
        <Toolbar sx={{ minHeight: 64 }}>
          <Typography component="h1" variant="h5" sx={{ fontWeight: 700, color: "text.primary" }}>
            Customer Support AI
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button component={Link} to="/" color="primary" variant="text">
              New Query?
            </Button>
            <Button component={Link} to="/history" color="secondary" variant="text">
              Past Conversations
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "260px 1fr 300px" },
          gap: 2,
          px: 2,
          py: 3
        }}
      >
        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <SidebarNav />
        </Box>
        <Container disableGutters sx={{ px: { xs: 0, md: 2 } }}>
          {children}
        </Container>
        <Box sx={{ display: { xs: "none", md: "block" } }}>
          <RightPanel />
        </Box>
      </Box>
    </Box>
  );
}
