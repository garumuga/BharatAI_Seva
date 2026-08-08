import { Box, Paper, Typography } from "@mui/material";

const HealthcarePage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Healthcare
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Typography variant="body1">
          Welcome to the Healthcare module.
        </Typography>

        <Typography color="text.secondary" mt={2}>
          Upcoming Features:
        </Typography>

        <ul>
          <li>Ayushman Bharat eligibility</li>
          <li>Nearby hospitals</li>
          <li>Health scheme guidance</li>
          <li>Medicine information</li>
          <li>Symptom assistance (AI)</li>
        </ul>
      </Paper>
    </Box>
  );
}

export default HealthcarePage;