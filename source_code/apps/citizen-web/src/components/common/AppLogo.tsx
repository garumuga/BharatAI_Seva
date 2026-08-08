import { Box, Typography } from "@mui/material";

export default function AppLogo() {
  return (
    <Box display="flex" alignItems="center" gap={1}>
      <Typography
        variant="h5"
        color="primary"
        fontWeight={700}
      >
        🇮🇳 BharatAI Seva
      </Typography>
    </Box>
  );
}