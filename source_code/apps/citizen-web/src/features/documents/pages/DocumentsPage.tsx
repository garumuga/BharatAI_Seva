import {
  Box,
  Button,
  Paper,
  Typography
} from "@mui/material";

const DocumentsPage = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Document AI
      </Typography>

      <Paper sx={{ p: 4 }}>
        <Typography mb={3}>
          Upload documents for AI explanation.
        </Typography>

        <Button
          variant="contained"
        >
          Upload Document
        </Button>
      </Paper>
    </Box>
  );
}

export default DocumentsPage;