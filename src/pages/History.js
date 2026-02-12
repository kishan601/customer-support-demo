import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, Typography, Stack, Divider, Chip, Rating, Button } from "@mui/material";

export default function History() {
  const history = JSON.parse(localStorage.getItem("conversation_history") || "[]");
  return (
    <Stack spacing={2}>
      <Typography variant="h5">Past Conversations</Typography>
      <Stack spacing={2}>
        {history.length === 0 && <Typography>No past conversations</Typography>}
        {history.map((h) => (
          <Card key={h.id}>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography variant="body2">Rating:</Typography>
                <Rating value={h.rating || 0} readOnly />
              </Stack>
              {h.feedback && <Typography sx={{ mt: 1.5 }}>{h.feedback}</Typography>}
              <Divider sx={{ my: 1.5 }} />
              <Stack spacing={1}>
                {h.messages.map((m, i) => (
                  <Chip
                    key={i}
                    label={`${m.role === "user" ? "You" : "AI"}: ${m.text}`}
                    color={m.role === "user" ? "primary" : "secondary"}
                    variant="outlined"
                  />
                ))}
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
      <Button component={Link} to="/" variant="outlined">
        New Query?
      </Button>
    </Stack>
  );
}
