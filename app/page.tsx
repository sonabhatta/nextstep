"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Button,
  TextField,
  Container,
  Typography,
  Paper,
  Box,
} from "@mui/material";

export default function Home() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [lastMessage, setLastMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [started, setStarted] = useState(false);

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setResumeFile(file);
  }

  async function generateRoadmap() {
    setLoading(true);
    setResponse("");
    setLastMessage(input || (resumeFile ? `Uploaded resume: ${resumeFile.name}` : ""));

    const formData = new FormData();
    formData.append("message", input);

    if (resumeFile) {
      formData.append("file", resumeFile);
    }

    const res = await fetch("/api/gemini", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setResponse(data.reply || data.error);
    setLoading(false);
  }

  if (!started) {
    return (
      <Box
        sx={{
          height: "100vh",
          overflow: "hidden",
          background: "linear-gradient(135deg, #eef6ff, #ffffff, #f8efff)",
          display: "flex",
        }}
      >
        {/* Sidebar Navbar */}
        <Box
          sx={{
            width: 80,
            background: "linear-gradient(180deg, #2563eb, #9333ea)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            py: 3,
            position: "fixed",
            height: "100vh",
            zIndex: 100,
            borderRight: "1px solid rgba(0,0,0,0.1)",
          }}
        >
          <Button
            onClick={() => router.push("/")}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: 0,
              width: 56,
              height: 56,
              borderRadius: "12px",
              backgroundColor: "rgba(255,255,255,0.2)",
              color: "white",
              fontSize: 32,
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.3)",
              },
              cursor: "pointer",
            }}
          >
            🧠
          </Button>
        </Box>

        {/* Main Content */}
        <Box
          sx={{
            flex: 1,
            marginLeft: "80px",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <Container maxWidth="md" sx={{ textAlign: "center", flex: 1, pt: 6 }}>
          <Typography
            sx={{
              display: "inline-block",
              px: 2,
              py: 1,
              borderRadius: 5,
              backgroundColor: "#dbeafe",
              color: "#2563eb",
              mb: 3,
            }}
          >
            ✨ AI-Powered Career Guidance
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontWeight: "bold",
              background: "linear-gradient(90deg, #2563eb, #9333ea)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 2,
            }}
          >
            NextStep AI
          </Typography>

          <Typography variant="h6" sx={{ color: "#475569", mb: 4 }}>
            Not sure what career path to choose? Upload your resume or ask a
            question, and let AI guide your next step.
          </Typography>

          <Button
            variant="contained"
            size="large"
            onClick={() => setStarted(true)}
            sx={{
              borderRadius: 8,
              px: 5,
              py: 1.5,
              background: "linear-gradient(90deg, #2563eb, #9333ea)",
            }}
          >
            Start Chat →
          </Button>

          <Button
            variant="outlined"
            size="large"
            onClick={() => router.push("/class-consultation")}
            sx={{
              borderRadius: 8,
              px: 5,
              py: 1.5,
              ml: 2,
              borderColor: "#2563eb",
              color: "#2563eb",
            }}
          >
            📚 Plan Classes
          </Button>

          <Paper
            elevation={4}
            sx={{
              mt: 6,
              p: 4,
              borderRadius: 5,
              maxWidth: 600,
              mx: "auto",
              backgroundColor: "rgba(255,255,255,0.85)",
            }}
          >
            <Typography sx={{ fontSize: 50 }}>🧠</Typography>
            <Typography variant="h6" sx={{ mt: 2 }}>
              Share your interests, skills, goals, or resume
            </Typography>
            <Typography sx={{ color: "#64748b", mt: 1 }}>
              Get personalized career recommendations in minutes
            </Typography>
          </Paper>
        </Container>

          <Box sx={{ textAlign: "center", py: 2, color: "#64748b" }}>
            © 2026 NextStep AI · Built for career clarity
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #eef6ff, #ffffff, #f8efff)",
        display: "flex",
      }}
    >
      {/* Sidebar Navbar */}
      <Box
        sx={{
          width: 80,
          background: "linear-gradient(180deg, #2563eb, #9333ea)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          py: 3,
          position: "fixed",
          height: "100vh",
          zIndex: 100,
          borderRight: "1px solid rgba(0,0,0,0.1)",
        }}
      >
        <Button
          onClick={() => setStarted(false)}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 0,
            width: 56,
            height: 56,
            borderRadius: "12px",
            backgroundColor: "rgba(255,255,255,0.2)",
            color: "white",
            fontSize: 32,
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.3)",
            },
            cursor: "pointer",
          }}
        >
          🧠
        </Button>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          marginLeft: "80px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Container maxWidth="md" sx={{ flex: 1, py: 4 }}>
        <Paper elevation={3} sx={{ p: 3, borderRadius: 4, mb: 3 }}>
          <Typography sx={{ fontWeight: "bold", mb: 1 }}>
            🧠 AI Assistant
          </Typography>
          <Typography>
            Hi! I&apos;m your NextStep AI assistant. Paste your resume, upload a
            PDF, or tell me about your interests and goals.
          </Typography>
        </Paper>

        {lastMessage && (
          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
            <Paper
              sx={{
                p: 2,
                borderRadius: 4,
                maxWidth: "70%",
                color: "white",
                background: "linear-gradient(90deg, #2563eb, #9333ea)",
              }}
            >
              <Typography sx={{ fontWeight: "bold", mb: 1 }}>You</Typography>
              <Typography>{lastMessage}</Typography>
            </Paper>
          </Box>
        )}

        {loading && (
          <Box sx={{ display: "flex", justifyContent: "flex-start", mb: 2 }}>
            <Paper elevation={3} sx={{ p: 3, borderRadius: 4 }}>
              <Typography sx={{ fontWeight: "bold" }}>
                🤖 AI Assistant is thinking...
              </Typography>
            </Paper>
          </Box>
        )}

        {response && (
          <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
            <Paper
              elevation={3}
              sx={{
                p: 3,
                borderRadius: 4,
                maxWidth: "85%",
                backgroundColor: "#ffffff",
              }}
            >
              <Typography sx={{ fontWeight: "bold", mb: 2 }}>
                🤖 AI Assistant
              </Typography>

              {response
                .replaceAll("**", "")
                .split("\n")
                .map((line, index) => {
                  const isTitle =
                    line.includes("Career Matches") ||
                    line.includes("Why These Fit") ||
                    line.includes("Skill Gaps") ||
                    line.includes("30-Day Roadmap") ||
                    line.includes("Starter Project");

                  return (
                    <Typography
                      key={index}
                      sx={{
                        mb: 1,
                        fontWeight: isTitle ? "bold" : "normal",
                        fontSize: isTitle ? "18px" : "14px",
                      }}
                    >
                      {line}
                    </Typography>
                  );
                })}
            </Paper>
          </Box>
        )}
      </Container>

      <Box
        sx={{
          p: 2,
          borderTop: "1px solid #e5e7eb",
          backgroundColor: "rgba(255,255,255,0.9)",
        }}
      >
        <Container maxWidth="md">
          {resumeFile && (
            <Typography sx={{ mb: 1, color: "#64748b", fontSize: 14 }}>
              Attached: {resumeFile.name}
            </Typography>
          )}

          <Box sx={{ display: "flex", gap: 1 }}>
            <Button variant="outlined" component="label" sx={{ borderRadius: 8 }}>
              📎 PDF
              <input
                hidden
                type="file"
                accept=".pdf,.txt,.md,.csv"
                onChange={handleFileUpload}
              />
            </Button>

            <TextField
              fullWidth
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tell me about your interests, goals, or paste resume text..."
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 8,
                  backgroundColor: "#f8fafc",
                },
              }}
            />

            <Button
              variant="contained"
              onClick={generateRoadmap}
              disabled={loading || (input.trim() === "" && !resumeFile)}
              sx={{
                borderRadius: "50%",
                minWidth: 56,
                height: 56,
                background: "linear-gradient(90deg, #2563eb, #9333ea)",
              }}
            >
              {loading ? "..." : "➤"}
            </Button>
          </Box>
        </Container>
      </Box>

        <Box sx={{ textAlign: "center", py: 2, color: "#64748b", fontSize: 14 }}>
          © 2026 NextStep AI · Resume-based career roadmap generator
        </Box>
      </Box>
    </Box>
  );
}