import {
  Box,
  Paper,
  Typography
} from "@mui/material";

const SettingsPage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Typography>
          Configure BharatAI Seva.
        </Typography>
      </Paper>
    </Box>
  );
}

export default SettingsPage;