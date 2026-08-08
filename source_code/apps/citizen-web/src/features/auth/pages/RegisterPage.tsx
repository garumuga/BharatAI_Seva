import {
  Container,
  Paper,
  Typography
} from "@mui/material";

const RegisterPage = () => {
  return (
    <Container
      maxWidth="sm"
      sx={{
        mt: 10
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 5,
          borderRadius: 3
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
        >
          Register
        </Typography>

        <Typography color="text.secondary">
          BharatAI Seva
        </Typography>
      </Paper>
    </Container>
  );
}

export default RegisterPage;