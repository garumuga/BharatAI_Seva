import { Box, Paper, Typography } from "@mui/material";

const FinancePage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Financial Inclusion
      </Typography>

      <Paper sx={{ p: 3 }}>
        <Typography>
          Financial education and banking assistance.
        </Typography>

        <ul>
          <li>UPI</li>
          <li>Insurance</li>
          <li>Pension Schemes</li>
          <li>PM Jan Dhan</li>
          <li>Banking FAQs</li>
        </ul>
      </Paper>
    </Box>
  );
}

export default FinancePage;