import React, { useState, useMemo } from "react";
import data from "../aiData/sampleData.json";
import ThumbUpIcon from "@mui/icons-material/ThumbUp";
import ThumbDownIcon from "@mui/icons-material/ThumbDown";
import AddIcon from "@mui/icons-material/Add";
import KeyboardVoiceIcon from "@mui/icons-material/KeyboardVoice";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import { Stack, TextField, Button, Paper, Box, Typography, Avatar, Menu, MenuItem, ListItemIcon, ListItemText, InputAdornment } from "@mui/material";

export default function Chat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  function saveConversation() {
    const history = JSON.parse(localStorage.getItem("conversation_history") || "[]");
    const entry = {
      id: Date.now(),
      messages,
      createdAt: new Date().toISOString()
    };
    localStorage.setItem("conversation_history", JSON.stringify([entry, ...history]));
  }
  const [toolsAnchor, setToolsAnchor] = useState(null);
  const openTools = Boolean(toolsAnchor);
  const handleToolsOpen = (e) => setToolsAnchor(e.currentTarget);
  const handleToolsClose = () => setToolsAnchor(null);

  const quickActions = [
    { label: "Write copy", color: "warning.main" },
    { label: "Image generation", color: "info.main" },
    { label: "Create avatar", color: "success.main" },
    { label: "Write code", color: "secondary.main" }
  ];

  const normalize = (s) =>
    (s || "")
      .toLowerCase()
      .trim()
      .replace(/[!?,;:'"().]/g, "")
      .replace(/\s+/g, " ");

  const normalizedMap = useMemo(() => {
    const map = {};
    if (Array.isArray(data)) {
      data.forEach((item) => {
        if (item && item.question && item.response) {
          map[normalize(item.question)] = item.response;
        }
      });
    } else if (data && typeof data === "object") {
      Object.entries(data).forEach(([question, response]) => {
        map[normalize(question)] = response;
      });
    }
    return map;
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    const userMsg = { role: "user", text: q };
    const key = normalize(q);
    const reply =
      normalizedMap[key] ||
      "Sorry, Did not understand your query!";
    const aiMsg = { role: "ai", text: reply, sentiment: null };
    const updated = [...messages, userMsg, aiMsg];
    setMessages(updated);
    const history = JSON.parse(localStorage.getItem("conversation_history") || "[]");
    const entry = { id: Date.now(), messages: updated, createdAt: new Date().toISOString() };
    localStorage.setItem("conversation_history", JSON.stringify([entry, ...history]));
    setInput("");
  }

  function setSentiment(index, sentiment) {
    setMessages((prev) =>
      prev.map((m, i) => (i === index ? { ...m, sentiment } : m))
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateRows: "1fr auto",
        height: "calc(100vh - 120px)",
        maxWidth: 860,
        mx: "auto"
      }}
    >
      <Box
        sx={{
          overflowY: "auto",
          pr: 1,
          display: "flex",
          flexDirection: "column",
          gap: 1.5
        }}
      >
        {messages.length === 0 && (
          <Box
            sx={{
              textAlign: "center",
              minHeight: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Welcome to Script
            </Typography>
            <Typography variant="body1" sx={{ color: "text.secondary", mt: 1 }}>
              Get started by picking a task. Not sure where to start?
            </Typography>
            <Box
              sx={{
                mt: 2,
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 1.5,
                maxWidth: 520,
                mx: "auto"
              }}
            >
              {quickActions.map((c, idx) => (
                <Button
                  key={idx}
                  sx={{
                    px: 2,
                    py: 1,
                    borderRadius: "9999px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 0.75,
                    bgcolor: "background.paper",
                    border: "1px solid",
                    borderColor: "divider"
                  }}
                  variant="outlined"
                  color="inherit"
                  endIcon={<AddIcon fontSize="small" />}
                >
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      bgcolor: c.color
                    }}
                  />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {c.label}
                  </Typography>
                </Button>
              ))}
            </Box>
          </Box>
        )}
        {messages.map((m, i) => {
          const isUser = m.role === "user";
          return (
            <Box
              key={i}
              sx={{
                display: "flex",
                justifyContent: isUser ? "flex-end" : "flex-start"
              }}
            >
              <Stack
                direction={isUser ? "row-reverse" : "row"}
                spacing={1.25}
                alignItems="flex-end"
                sx={{ maxWidth: "70%" }}
              >
                <Avatar sx={{ bgcolor: isUser ? "primary.main" : "secondary.main" }}>
                  {isUser ? "You" : "AI"}
                </Avatar>
                <Paper
                  sx={{
                    px: 2,
                    py: 1.25,
                    borderRadius: 3,
                    bgcolor: isUser ? "primary.50" : "secondary.50",
                    position: "relative"
                  }}
                >
                  <Typography variant="body1">{m.text}</Typography>
                  {!isUser && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: -6,
                        right: -6,
                        display: "flex",
                        gap: 0.5,
                        opacity: 0,
                        transition: "opacity .2s ease",
                        ".MuiPaper-root:hover &": { opacity: 1 }
                      }}
                    >
                      <Button
                        onClick={() => setSentiment(i, "up")}
                        color={m.sentiment === "up" ? "success" : "inherit"}
                        variant="text"
                        aria-label="Like"
                        size="small"
                      >
                        <ThumbUpIcon fontSize="small" />
                      </Button>
                      <Button
                        onClick={() => setSentiment(i, "down")}
                        color={m.sentiment === "down" ? "error" : "inherit"}
                        variant="text"
                        aria-label="Dislike"
                        size="small"
                      >
                        <ThumbDownIcon fontSize="small" />
                      </Button>
                    </Box>
                  )}
                </Paper>
              </Stack>
            </Box>
          );
        })}
      </Box>

      <Box
        sx={{
          position: "fixed",
          bottom: 24,
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(860px, calc(100% - 48px))",
          zIndex: 1000
        }}
      >
        <Paper
          sx={{
            p: 2,
            borderRadius: 0,
            boxShadow: "0 1px 2px rgba(2,12,27,0.08), 0 8px 16px rgba(2,12,27,0.08)"
          }}
        >
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
              display: "grid",
              gridTemplateColumns: "auto 1fr auto auto",
              alignItems: "center",
              gap: 1
            }}
          >
            <Box>
              <Button variant="text" color="success" onClick={handleToolsOpen}>
                + Tools
              </Button>
              <Menu
                anchorEl={toolsAnchor}
                open={openTools}
                onClose={handleToolsClose}
                keepMounted
              >
                <MenuItem onClick={handleToolsClose}>
                  <ListItemIcon>
                    <AttachFileIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText>Attach</ListItemText>
                </MenuItem>
                <MenuItem onClick={handleToolsClose}>
                  <ListItemIcon>
                    <KeyboardVoiceIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText>Voice Message</ListItemText>
                </MenuItem>
                <MenuItem onClick={handleToolsClose}>
                  <ListItemIcon>
                    <AddIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText>Browse Prompts</ListItemText>
                </MenuItem>
              </Menu>
            </Box>
            <TextField
              fullWidth
              placeholder="Please tell me about your query!"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              inputProps={{ "aria-label": "Ask query" }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                      {input.length} / 3000
                    </Typography>
                  </InputAdornment>
                )
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 0,
                  pr: 1.5
                }
              }}
            />
            <Button
              type="button"
              onClick={saveConversation}
              color="success"
              variant="contained"
              size="small"
              sx={{ minWidth: 36, px: 1, py: 0.25, borderRadius: 1 }}
            >
              Save
            </Button>
            <Button
              type="submit"
              color="success"
              size="small"
              sx={{ borderRadius: 1, px: 1.5, minWidth: 48 }}
            >
              Send
            </Button>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
