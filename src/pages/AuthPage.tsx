
import { useState, type FormEvent } from "react";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Divider,
  IconButton,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";

import { login, signup, type AuthUser } from "../services/authService";

interface AuthPageProps {
  onAuthenticated: (data: {
    user: AuthUser;
    accessToken: string;
  }) => void;
}

type AuthMode = "signin" | "signup";

export default function AuthPage({
  onAuthenticated,
}: AuthPageProps) {
  const [mode, setMode] = useState<AuthMode>("signin");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isSignup = mode === "signup";

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError("");
    setSuccess("");
    setPassword("");
    setConfirmPassword("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (isSignup) {
      if (password.length < 8) {
        setError("Password must contain at least 8 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    try {
      setLoading(true);

      if (isSignup) {
        await signup(name.trim(), email.trim(), password);

        setSuccess("Account created successfully! Please sign in.");
        setMode("signin");
        setPassword("");
        setConfirmPassword("");
      } else {
        const result = await login(email.trim(), password);

        onAuthenticated({
          user: result.user,
          accessToken: result.accessToken,
        });
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  };

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#F8FAFC",
    color: "#1E293B",

    "& input": {
      color: "#1E293B",
      WebkitTextFillColor: "#1E293B",
    },

    "& input::placeholder": {
      color: "#94A3B8",
      opacity: 0.3,
    },

    "& fieldset": {
      borderColor: "#E2E8F0",
    },

    "&:hover fieldset": {
      borderColor: "#94A3B8",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#635BFF",
    },
  },
};

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 2, md: 4 },
        background:
          "radial-gradient(circle at 15% 20%, #25346B 0%, transparent 35%), radial-gradient(circle at 85% 80%, #31245F 0%, transparent 35%), #0B1020",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: "1100px",
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 0.85fr" },
          overflow: "hidden",
          borderRadius: "28px",
         
          boxShadow: "0 30px 100px rgba(0,0,0,0.35)",
        }}
      >
        {/* Left branding section */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            flexDirection: "column",
            justifyContent: "space-between",
            p: 6,
            color: "white",
            minHeight: "680px",
            background:
              "linear-gradient(145deg, #171F43 0%, #282B68 55%, #493C9C 100%)",
          }}
        >
          <Box>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: "13px",
                  display: "grid",
                  placeItems: "center",
                  backgroundColor: "#7767F5",
                }}
              >
                <AutoAwesomeRoundedIcon />
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 800 }}>
                RAG Workspace
              </Typography>
            </Stack>

            <Box sx={{ mt: 12 }}>
              <Typography
                variant="h3"
                sx= {{
                    lineHeight: "1.2",
                    fontWeight: "800",
                    letterSpacing: "-1.5px",
                }}
              >
                Your knowledge.
                <br />
                One conversation
                <br />
                away.
              </Typography>

              <Typography
                sx={{
                  mt: 3,
                  color: "#C5C9E8",
                  fontSize: "16px",
                  lineHeight: 1.8,
                  maxWidth: "390px",
                }}
              >
                Connect your documents, configure your AI models,
                and get meaningful answers from your knowledge base.
              </Typography>
            </Box>
          </Box>

          <Box>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.15)", mb: 3 }} />

            <Typography color="#B8BDE0" sx={{fontSize: "13"}}>
              Built for intelligent knowledge retrieval.
            </Typography>
          </Box>
        </Box>

        {/* Right authentication section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: { xs: 3, sm: 5, md: 6 },
            minHeight: { xs: "650px", md: "680px" },
          }}
        >
          <Box sx={{ width: "100%", maxWidth: "390px" }}>
            <Box
              sx={{
                display: { xs: "flex", md: "none" },
                alignItems: "center",
                gap: 1,
                mb: 5,
              }}
            >
              <AutoAwesomeRoundedIcon sx={{ color: "#635BFF" }} />
              <Typography sx={{fontWeight: "800"}}>RAG Workspace</Typography>
            </Box>

            <Typography
              variant="h4"
              color="#0B1020"
              sx = {{
                fontWeight: "800",
                letterSpacing: "-1px"     
              }}
            >
              {isSignup ? "Create account" : "Welcome back"}
            </Typography>

            <Typography color="red" sx={{ mt: 1, mb: 4 }}>
              {isSignup
                ? "Create your account to get started."
                : "Sign in to continue to your workspace."}
            </Typography>

            {/* Mode switch */}
            <Box
              sx={{
                display: "flex",
                p: 0.6,
                mb: 3,
                borderRadius: "12px",
                backgroundColor: "#F1F3F9",
              }}
            >
              {(["signin", "signup"] as AuthMode[]).map((item) => (
                <Button
                  key={item}
                  fullWidth
                  onClick={() => switchMode(item)}
                  sx={{
                    py: 1.2,
                    borderRadius: "9px",
                    textTransform: "none",
                    fontWeight: 700,
                    color: mode === item ? "#252B42" : "#8490A5",
                    backgroundColor:
                      mode === item ? "#FFFFFF" : "transparent",
                    boxShadow:
                      mode === item
                        ? "0 2px 8px rgba(15,23,42,0.08)"
                        : "none",
                    "&:hover": {
                      backgroundColor:
                        mode === item ? "#FFFFFF" : "transparent",
                    },
                  }}
                >
                  {item === "signin" ? "Sign in" : "Sign up"}
                </Button>
              ))}
            </Box>

            {error && (
              <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                {error}
              </Alert>
            )}

            {success && (
              <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
                {success}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2.2}>
                {isSignup && (
                  <Box>
                    <Typography sx={{mb: 0.8, fontWeight: "700", fontSize : "13"}}>
                      Full name
                    </Typography>

                    <TextField
                      fullWidth
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      sx={inputStyles}
                    />
                  </Box>
                )}

                <Box>
                  <Typography sx={{mb: 0.8, fontWeight: "700", fontSize : "13"}}>
                    Email address
                  </Typography>

                  <TextField
                    fullWidth
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    sx={inputStyles}
                  />
                </Box>

                <Box>
                  <Typography sx={{mb: 0.8, fontWeight: "700", fontSize : "13"}}>
                    Password
                  </Typography>

                  <TextField
                    fullWidth
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    sx={inputStyles}
                    slotProps={{
                      input: {
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowPassword((prev) => !prev)}
                              edge="end"
                              aria-label="Toggle password visibility"
                            >
                              {showPassword ? (
                                <VisibilityOffRoundedIcon />
                              ) : (
                                <VisibilityRoundedIcon />
                              )}
                            </IconButton>
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </Box>

                {isSignup && (
                  <Box>
                    <Typography sx={{mb: 0.8, fontWeight: "700", fontSize : "13"}}>
                      Confirm password
                    </Typography>

                    <TextField
                      fullWidth
                      type="password"
                      placeholder="Re-enter your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      sx={inputStyles}
                    />
                  </Box>
                )}

                <Button
                  type="submit"
                  fullWidth
                  disabled={loading}
                  sx={{
                    mt: 1,
                    py: 1.6,
                    borderRadius: "12px",
                    textTransform: "none",
                    fontSize: 15,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    background:
                      "linear-gradient(100deg, #635BFF 0%, #8067F5 100%)",
                    boxShadow: "0 8px 20px rgba(99,91,255,0.25)",
                    "&:hover": {
                      background:
                        "linear-gradient(100deg, #5148E5 0%, #7055E8 100%)",
                    },
                  }}
                >
                  {loading ? (
                    <CircularProgress size={23} sx={{ color: "white" }} />
                  ) : isSignup ? (
                    "Create account"
                  ) : (
                    "Sign in to workspace"
                  )}
                </Button>
              </Stack>
            </Box>

            <Typography
              
              color="#8490A5"
              sx={{ mt: 4, textAlign: "center",fontSize: "13" }}
            >
              {isSignup
                ? "Already have an account?"
                : "Don't have an account?"}{" "}
              <Box
                component="button"
                type="button"
                onClick={() => switchMode(isSignup ? "signin" : "signup")}
                sx={{
                  border: 0,
                  p: 0,
                  background: "none",
                  color: "#635BFF",
                  fontWeight: 700,
                  cursor: "pointer",
                  font: "inherit",
                }}
              >
                {isSignup ? "Sign in" : "Create an account"}
              </Box>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
