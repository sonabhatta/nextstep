"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  TextField,
  Typography,
  Box,
  Avatar,
  IconButton,
  Tooltip,
} from "@mui/material";

type Message = {
  role: "user" | "assistant";
  content: string;
  fileName?: string;
};

const features = [
  { icon: "📄", title: "Resume Analysis", desc: "Instant insights from your PDF." },
  { icon: "🎯", title: "Career Matching", desc: "Roles aligned with your skills." },
  { icon: "🗺️", title: "30-Day Roadmap", desc: "A clear plan to your next job." },
];

export default function Home() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm your NextStep AI assistant. Upload a resume PDF or tell me about your interests and goals — I'll help guide your next career step!",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [started, setStarted] = useState(false);
  const [fileInputKey, setFileInputKey] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setResumeFile(file);
  }

  function handleRemoveFile() {
    setResumeFile(null);
    setFileInputKey((prev) => prev + 1);
  }

  async function sendMessage() {
    if (loading || (input.trim() === "" && !resumeFile)) return;

    const userMessage: Message = {
      role: "user",
      content: input || "",
      fileName: resumeFile?.name,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    const formData = new FormData();
    formData.append("message", input);
    if (resumeFile) formData.append("file", resumeFile);

    handleRemoveFile();

    try {
      const res = await fetch("/api/gemini", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || data.error || "Something went wrong.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Network error. Please try again.",
        },
      ]);
    }

    setLoading(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  const formatMessage = (text: string) =>
    text.replaceAll("**", "").split("\n").map((line, i) => {
      const isTitle = [
        "Career Matches",
        "Why These Fit",
        "Skill Gaps",
        "30-Day Roadmap",
        "Starter Project",
      ].some((t) => line.includes(t));

      return (
        <Typography
          key={i}
          sx={{
            mb: 0.3,
            fontWeight: isTitle ? 700 : 400,
            fontSize: "13px",
            lineHeight: 1.65,
          }}
        >
          {line || "\u00A0"}
        </Typography>
      );
    });

  const pageBg =
    "linear-gradient(135deg, #dbeafe 0%, #eef2ff 50%, #ede9fe 100%)";

  if (!started) {
    return (
      <Box
        sx={{
          height: "100vh",
          overflow: "hidden",
          background: pageBg,
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "-5%",
            left: "20%",
            width: 450,
            height: 450,
            borderRadius: "50%",
            pointerEvents: "none",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            bottom: "5%",
            right: "5%",
            width: 380,
            height: 380,
            borderRadius: "50%",
            pointerEvents: "none",
            background:
              "radial-gradient(circle, rgba(168,85,247,0.09) 0%, transparent 70%)",
          }}
        />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 5,
            py: 2,
            zIndex: 2,
          }}
        >
          <Box
            onClick={() => router.push("/")}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.25,
              cursor: "pointer",
              "&:hover": { opacity: 0.8 },
            }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "12px",
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
              }}
            >
              🧠
            </Box>

            <Typography
              sx={{
                fontWeight: 800,
                fontSize: 18,
                color: "#1e293b",
              }}
            >
              NextStep<Box component="span" sx={{ color: "#6366f1" }}>AI</Box>
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 1.5 }}>
            <Button
              onClick={() => router.push("/auth")}
              sx={{
                color: "#64748b",
                textTransform: "none",
                borderRadius: "10px",
              }}
            >
              Login
            </Button>

            <Button
              onClick={() => router.push("/class-consultation")}
              sx={{
                color: "#64748b",
                textTransform: "none",
                borderRadius: "10px",
              }}
            >
              📚 Plan Classes
            </Button>

            <Button
              variant="contained"
              onClick={() => setStarted(true)}
              sx={{
                textTransform: "none",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
              }}
            >
              Start Chat →
            </Button>
          </Box>
        </Box>

        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            px: 3,
            zIndex: 2,
          }}
        >
          <Typography
            sx={{
              display: "inline-block",
              px: 2,
              py: 0.7,
              borderRadius: 20,
              mb: 3,
              backgroundColor: "rgba(99,102,241,0.08)",
              color: "#6366f1",
              fontWeight: 700,
              fontSize: 12,
              textTransform: "uppercase",
            }}
          >
            AI-Powered Career Advisor
          </Typography>

          <Typography
            variant="h1"
            sx={{
              fontWeight: 900,
              fontSize: { xs: "2.4rem", md: "3.6rem" },
              lineHeight: 1.1,
              color: "#0f172a",
              mb: 2,
            }}
          >
            Your career,{" "}
            <Box
              component="span"
              sx={{
                background:
                  "linear-gradient(90deg, #6366f1, #a855f7, #ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              guided by AI
            </Box>
          </Typography>

          <Typography
            sx={{
              fontSize: "1rem",
              color: "#64748b",
              maxWidth: 480,
              lineHeight: 1.7,
              mb: 4,
            }}
          >
            Upload your resume or describe your goals. Get personalized career
            matches, skill gap analysis, and a 30-day action plan instantly.
          </Typography>

          <Box sx={{ display: "flex", gap: 2, mb: 5 }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => setStarted(true)}
              sx={{
                textTransform: "none",
                fontWeight: 700,
                borderRadius: "14px",
                px: 4,
                py: 1.5,
                background: "linear-gradient(135deg, #6366f1, #a855f7)",
              }}
            >
              🚀 Start for free
            </Button>

            <Button
              variant="outlined"
              size="large"
              onClick={() => router.push("/class-consultation")}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                borderRadius: "14px",
                px: 4,
                py: 1.5,
                borderColor: "#6366f1",
                color: "#6366f1",
              }}
            >
              📚 Plan my classes
            </Button>
          </Box>

          <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", justifyContent: "center" }}>
            {features.map((f, i) => (
              <Box
                key={i}
                sx={{
                  width: 190,
                  p: 2.5,
                  borderRadius: "18px",
                  backgroundColor: "rgba(255,255,255,0.75)",
                  boxShadow: "0 4px 16px rgba(99,102,241,0.08)",
                  textAlign: "left",
                }}
              >
                <Typography sx={{ fontSize: 24, mb: 1 }}>{f.icon}</Typography>
                <Typography sx={{ fontWeight: 700, fontSize: 13, mb: 0.5 }}>
                  {f.title}
                </Typography>
                <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                  {f.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ textAlign: "center", py: 1.5, zIndex: 2 }}>
          <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>
            © 2026 NextStep AI · Built for career clarity
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ height: "100vh", display: "flex", background: pageBg }}>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 3,
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 560,
            height: "78vh",
            maxHeight: 680,
            borderRadius: "24px",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            boxShadow: "0 8px 40px rgba(37,99,235,0.12)",
            background: "#ffffff",
          }}
        >
          <Box
            sx={{
              px: 2.5,
              py: 1.75,
              background: "linear-gradient(90deg, #2563eb, #9333ea)",
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Avatar sx={{ backgroundColor: "rgba(255,255,255,0.25)" }}>
              🧠
            </Avatar>

            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontWeight: 700, fontSize: 14, color: "white" }}>
                NextStep AI
              </Typography>
              <Typography sx={{ fontSize: 11, color: "rgba(255,255,255,0.8)" }}>
                ● Online · Career Advisor
              </Typography>
            </Box>

            <Tooltip title="Back to home">
              <IconButton
                size="small"
                onClick={() => setStarted(false)}
                sx={{ color: "white" }}
              >
                ✕
              </IconButton>
            </Tooltip>
          </Box>

          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              px: 2,
              py: 2,
              display: "flex",
              flexDirection: "column",
              gap: 1.5,
              backgroundColor: "#f8fafd",
            }}
          >
            {messages.map((msg, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  gap: 0.75,
                }}
              >
                {msg.role === "assistant" && (
                  <Avatar sx={{ width: 26, height: 26, fontSize: 13 }}>🧠</Avatar>
                )}

                <Box
                  sx={{
                    maxWidth: "78%",
                    px: 1.75,
                    py: 1.25,
                    borderRadius:
                      msg.role === "user"
                        ? "16px 16px 4px 16px"
                        : "16px 16px 16px 4px",
                    background:
                      msg.role === "user"
                        ? "linear-gradient(135deg, #2563eb, #9333ea)"
                        : "#ffffff",
                    color: msg.role === "user" ? "white" : "#374151",
                  }}
                >
                  {msg.fileName && (
                    <Typography sx={{ fontSize: 11, mb: 0.5 }}>
                      📄 {msg.fileName}
                    </Typography>
                  )}

                  {msg.role === "assistant" ? (
                    formatMessage(msg.content)
                  ) : (
                    <Typography sx={{ fontSize: 13 }}>{msg.content}</Typography>
                  )}
                </Box>
              </Box>
            ))}

            {loading && (
              <Typography sx={{ color: "#64748b", fontSize: 13 }}>
                AI is thinking...
              </Typography>
            )}

            <div ref={bottomRef} />
          </Box>

          <Box sx={{ px: 2, pt: 1.25, pb: 1.5, backgroundColor: "#ffffff" }}>
            {resumeFile && (
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.75,
                  mb: 1,
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 20,
                  backgroundColor: "#eff6ff",
                }}
              >
                <Typography sx={{ fontSize: 12, color: "#2563eb" }}>
                  📄 {resumeFile.name}
                </Typography>
                <IconButton size="small" onClick={handleRemoveFile}>
                  ✕
                </IconButton>
              </Box>
            )}

            <Box
              sx={{
                display: "flex",
                alignItems: "flex-end",
                gap: 0.75,
                backgroundColor: "#f8fafc",
                borderRadius: 3,
                border: "1.5px solid #e2e8f0",
                px: 1.25,
                py: 0.75,
              }}
            >
              <Button component="label" sx={{ minWidth: 0 }}>
                📎
                <input
                  key={fileInputKey}
                  hidden
                  type="file"
                  accept=".pdf,.txt,.md,.csv"
                  onChange={handleFileUpload}
                />
              </Button>

              <TextField
                fullWidth
                multiline
                maxRows={3}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Message NextStep AI..."
                variant="standard"
                slotProps={{
                  input: {
                    disableUnderline: true,
                  },
                }}
              />

              <IconButton
                onClick={sendMessage}
                disabled={loading || (input.trim() === "" && !resumeFile)}
                sx={{
                  background:
                    loading || (input.trim() === "" && !resumeFile)
                      ? "#e2e8f0"
                      : "linear-gradient(135deg, #2563eb, #9333ea)",
                  color: "white",
                }}
              >
                ➤
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}