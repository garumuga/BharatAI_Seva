import {
  Box,
  Button,
  Container,
  Link,
  Paper,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // TODO: Connect to backend
    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, #e7f0ff 0%, #f4f8ff 45%, #ffffff 100%)",
        display: "flex",
        alignItems: "center"
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={10}
          sx={{
            borderRadius: 5,
            overflow: "hidden"
          }}
        >
          <Box
            display="flex"
            flexDirection={{ xs: "column", md: "row" }}
          >
            {/* Left Panel */}
            <Box
              sx={{
                flex: 1,
                background: "linear-gradient(180deg, #e6f0ff 0%, #d7e7ff 55%, #eef6ff 100%)",
                color: "#0f172a",
                p: 6,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center"
              }}
            >
              <Typography variant="h3" fontWeight="bold">
                BharatAI
              </Typography>

              <Typography variant="h4" gutterBottom>
                Seva
              </Typography>

              <Typography sx={{ mt: 2 }}>
                AI-powered multilingual assistant for
                Healthcare,
                Government Services,
                Financial Inclusion and Digital India.
              </Typography>
            </Box>

            {/* Right Panel */}
            <Box
              sx={{
                flex: 1,
                p: 5
              }}
            >
              <Typography variant="h4" gutterBottom>
                Welcome Back
              </Typography>

              <Typography color="text.secondary">
                Sign in to continue
              </Typography>

              <Stack spacing={3} mt={4}>

                <TextField
                  label="Email Address"
                  fullWidth
                />

                <TextField
                  label="Password"
                  type="password"
                  fullWidth
                />

                <Button
                  variant="contained"
                  size="large"
                  onClick={handleLogin}
                  sx={{
                    background: "linear-gradient(90deg, #2563eb 0%, #4f8cff 100%)",
                    py: 1.2,
                    borderRadius: 2,
                    textTransform: "none",
                    fontWeight: 700
                  }}
                >
                  Login
                </Button>

                <Typography align="center">
                  Forgot Password?
                </Typography>

                <Typography align="center">
                  Don't have an account?{" "}
                  <Link
                    component="button"
                    onClick={() => navigate("/register")}
                  >
                    Register
                  </Link>
                </Typography>

              </Stack>

            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}