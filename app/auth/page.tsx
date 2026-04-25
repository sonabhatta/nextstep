"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  TextField,
  Typography,
  Divider,
  Alert,
} from "@mui/material";

type Tab = "login" | "signup";

export default function AuthPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError("");
  }

  async function handleSubmit() {
    if (tab === "signup") {
      if (!form.name.trim()) return setError("Please enter your name.");
      if (!form.email.trim()) return setError("Please enter your email.");
      if (form.password.length < 6)
        return setError("Password must be at least 6 characters.");
      if (form.password !== form.confirm)
        return setError("Passwords do not match.");
    } else {
      if (!form.email.trim()) return setError("Please enter your email.");
      if (!form.password) return setError("Please enter your password.");
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    router.push("/");
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleSubmit();
  }

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
      backgroundColor: "#f8fafc",
    },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #dbeafe, #ffffff, #ede9fe)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 420,
          borderRadius: "24px",
          backgroundColor: "rgba(255,255,255,0.9)",
          boxShadow: "0 20px 60px rgba(99,102,241,0.15)",
          p: 4,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 3,
            cursor: "pointer",
          }}
          onClick={() => router.push("/")}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: "11px",
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
            }}
          >
            🧠
          </Box>

          <Typography sx={{ fontWeight: 800, fontSize: 18 }}>
            NextStep<span style={{ color: "#6366f1" }}>AI</span>
          </Typography>
        </Box>

        <Typography
          sx={{
            fontWeight: 900,
            fontSize: "1.7rem",
            color: "#0f172a",
            mb: 0.5,
          }}
        >
          {tab === "login" ? "Welcome back" : "Create your account"}
        </Typography>

        <Typography sx={{ fontSize: 14, color: "#64748b", mb: 3 }}>
          {tab === "login"
            ? "Sign in to continue your career journey."
            : "Start your AI-powered career journey today."}
        </Typography>

        <Box
          sx={{
            display: "flex",
            mb: 3,
            backgroundColor: "#f1f5f9",
            borderRadius: "12px",
            p: 0.5,
          }}
        >
          <Button
            onClick={() => {
              setTab("login");
              setError("");
            }}
            sx={{
              flex: 1,
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "9px",
              color: tab === "login" ? "#1e293b" : "#94a3b8",
              backgroundColor: tab === "login" ? "white" : "transparent",
            }}
          >
            Log In
          </Button>

          <Button
            onClick={() => {
              setTab("signup");
              setError("");
            }}
            sx={{
              flex: 1,
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "9px",
              color: tab === "signup" ? "#1e293b" : "#94a3b8",
              backgroundColor: tab === "signup" ? "white" : "transparent",
            }}
          >
            Sign Up
          </Button>
        </Box>

        <Box
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          onKeyDown={handleKeyDown}
        >
          {tab === "signup" && (
            <TextField
              label="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              fullWidth
              size="small"
              sx={inputSx}
            />
          )}

          <TextField
            label="Email address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            fullWidth
            size="small"
            sx={inputSx}
          />

          <TextField
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            fullWidth
            size="small"
            sx={inputSx}
          />

          {tab === "signup" && (
            <TextField
              label="Confirm Password"
              name="confirm"
              type="password"
              value={form.confirm}
              onChange={handleChange}
              fullWidth
              size="small"
              sx={inputSx}
            />
          )}

          {error && (
            <Alert severity="error" sx={{ borderRadius: "10px" }}>
              {error}
            </Alert>
          )}

          <Button
            variant="contained"
            fullWidth
            onClick={handleSubmit}
            disabled={loading}
            sx={{
              textTransform: "none",
              fontWeight: 700,
              borderRadius: "12px",
              py: 1.3,
              background: "linear-gradient(135deg, #6366f1, #a855f7)",
            }}
          >
            {loading
              ? "Please wait..."
              : tab === "login"
              ? "Log In"
              : "Create Account"}
          </Button>
        </Box>

        <Divider sx={{ my: 3 }}>
          <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
            or continue with
          </Typography>
        </Divider>

        <Box sx={{ display: "flex", gap: 1.5 }}>
          <Button fullWidth variant="outlined" sx={{ borderRadius: "12px" }}>
            Google
          </Button>
          <Button fullWidth variant="outlined" sx={{ borderRadius: "12px" }}>
            LinkedIn
          </Button>
        </Box>

        <Typography
          sx={{ textAlign: "center", fontSize: 13, color: "#94a3b8", mt: 3 }}
        >
          {tab === "login"
            ? "Don't have an account? "
            : "Already have an account? "}

          <Box
            component="span"
            onClick={() => {
              setTab(tab === "login" ? "signup" : "login");
              setError("");
            }}
            sx={{
              color: "#6366f1",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {tab === "login" ? "Sign up free" : "Log in"}
          </Box>
        </Typography>
      </Box>
    </Box>
  );
}