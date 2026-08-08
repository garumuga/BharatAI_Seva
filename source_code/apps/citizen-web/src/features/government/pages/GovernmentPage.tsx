import { Box, Paper, Typography } from "@mui/material";

const GovernmentPage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Government Services
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Typography>
          Search and explore government schemes.
        </Typography>

        <ul>
          <li>PM Kisan</li>
          <li>PM Awas Yojana</li>
          <li>Passport Services</li>
          <li>Driving Licence</li>
          <li>DigiLocker</li>
        </ul>
      </Paper>
    </Box>
  );
}

export default GovernmentPage;