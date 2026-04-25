"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

export default function ClassConsultation() {
  const router = useRouter();
  const [major, setMajor] = useState("");
  const [classes, setClasses] = useState("");
  const [goal, setGoal] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastUserInput, setLastUserInput] = useState("");

  async function generatePlan() {
    setLoading(true);
    setResult("");

    
    setLastUserInput(
      `Major: ${major}\nCompleted Classes: ${classes}\nCareer Goal: ${goal}`
    );

    const formData = new FormData();

    formData.append(
      "message",
      `
Major: ${major}
Completed or Current Classes: ${classes}
Career Goal: ${goal}

Use Southeastern Louisiana University Computer Science curriculum.
Suggest next semester classes based on what the student has already taken.
`
    );

    formData.append("task", "class-planner");

    const res = await fetch("/api/gemini", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setResult(data.reply || data.error);
    setLoading(false);
  }

  
  const formatAIResponse = (text: string) => {
    return text.split("\n").map((line, index) => {
      const isTitle =
        line.includes("Next Semester Classes") ||
        line.includes("Why These Classes") ||
        line.includes("Missing Requirements") ||
        line.includes("Advisor Note");

      return (
        <Typography
          key={index}
          sx={{
            mb: 1.5,
            fontWeight: isTitle ? 700 : 400,
            fontSize: isTitle ? "16px" : "14px",
            lineHeight: 1.6,
            color: isTitle ? "#1f2937" : "#4b5563",
          }}
        >
          {line || "\u00A0"}
        </Typography>
      );
    });
  };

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
          📚
        </Button>
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          marginLeft: "80px",
        }}
      >
        <Container maxWidth="lg" sx={{ py: 4, display: "flex", gap: 3, minHeight: "100vh" }}>
        {/* Input Form Section - Left Side */}
        <Box sx={{ flex: "0 0 35%", minWidth: 300 }}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 3, position: "sticky", top: 80 }}>
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2, color: "#1f2937" }}>
              Your Information
            </Typography>

            <Typography sx={{ color: "#64748b", mb: 3, fontSize: 14 }}>
              Enter your details to get personalized class recommendations.
            </Typography>

            <TextField
              fullWidth
              label="Major / Concentration"
              value={major}
              onChange={(e) => setMajor(e.target.value)}
              placeholder="Example: Information Technology"
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              multiline
              rows={4}
              label="Completed or Current Classes"
              value={classes}
              onChange={(e) => setClasses(e.target.value)}
              placeholder="Example: CMPS 1610, CMPS 2800..."
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              label="Career Goal"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Example: Cybersecurity, Software Engineering"
              sx={{ mb: 3 }}
            />

            <Button
              variant="contained"
              fullWidth
              onClick={generatePlan}
              disabled={loading || !major || !classes || !goal}
              sx={{
                borderRadius: 2,
                py: 1.5,
                background: loading 
                  ? "linear-gradient(90deg, #9ca3af, #9ca3af)"
                  : "linear-gradient(90deg, #2563eb, #9333ea)",
                fontWeight: 600,
              }}
            >
              {loading ? "Generating..." : "Generate Plan"}
            </Button>
          </Paper>
        </Box>

        {/* Chat Section - Right Side */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mb: 2 }}>
            {/* User Message Bubble */}
            {lastUserInput && (
              <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                <Paper
                  elevation={0}
                  sx={{
                    maxWidth: "85%",
                    p: 2.5,
                    borderRadius: 3,
                    background: "linear-gradient(135deg, #2563eb, #9333ea)",
                    color: "white",
                  }}
                >
                  <Typography sx={{ fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                    {lastUserInput}
                  </Typography>
                </Paper>
              </Box>
            )}

            {/* AI Response Bubble */}
            {result && (
              <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
                <Paper
                  elevation={2}
                  sx={{
                    maxWidth: "85%",
                    p: 3,
                    borderRadius: 3,
                    backgroundColor: "#ffffff",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
                  }}
                >
                  {/* AI Label */}
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: 14,
                      color: "#6d3cff",
                      mb: 2,
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    🤖 AI Advisor
                  </Typography>

                  {/* Formatted Response */}
                  <Box sx={{ color: "#374151" }}>
                    {formatAIResponse(result)}
                  </Box>
                </Paper>
              </Box>
            )}

            {/* Loading State */}
            {loading && (
              <Box sx={{ display: "flex", justifyContent: "flex-start" }}>
                <Paper
                  elevation={2}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    backgroundColor: "#f3f4f6",
                  }}
                >
                  <Typography sx={{ color: "#6b7280", fontStyle: "italic" }}>
                    Thinking... ✨
                  </Typography>
                </Paper>
              </Box>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  </Box>
  );
}