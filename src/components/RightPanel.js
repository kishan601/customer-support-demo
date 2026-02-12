import React from "react";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Checkbox,
  IconButton
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const sampleProjects = [
  "New Project",
  "Learning From 100 Years o…",
  "Research officiants",
  "What does a senior lead de…",
  "Write a sweet note to your…",
  "Meet with cake bakers",
  "Meet with cake bakers"
];

export default function RightPanel() {
  return (
    <Box
      sx={{
        width: 300,
        p: 2,
        display: "flex",
        flexDirection: "column",
        gap: 1.5
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, flexGrow: 1 }}>
          Projects (7)
        </Typography>
        <IconButton size="small">
          <MoreVertIcon />
        </IconButton>
      </Box>
      <List dense>
        {sampleProjects.map((name, idx) => (
          <ListItem
            key={idx}
            secondaryAction={<Checkbox edge="end" />}
            sx={{ borderBottom: "1px solid rgba(0,0,0,0.06)" }}
          >
            <ListItemText primary={name} secondary="…" />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
