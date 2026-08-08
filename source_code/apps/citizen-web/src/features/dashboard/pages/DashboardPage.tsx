import {
  Grid,
  Paper,
  Typography,
  Box
} from "@mui/material";

const cards = [
  {
    title: "AI Chat",
    value: "Start"
  },
  {
    title: "Healthcare",
    value: "Explore"
  },
  {
    title: "Government Schemes",
    value: "Browse"
  },
  {
    title: "Financial Inclusion",
    value: "Learn"
  }
];

const DashboardPage = () => {
  return (
    <>
      <Typography variant="h4" mb={4}>
        Welcome to BharatAI Seva 🇮🇳
      </Typography>

      <Grid container spacing={3}>
        {cards.map((card) => (
          <Grid
            key={card.title}
            item
            xs={12}
            md={6}
          >
            <Paper
              elevation={4}
              sx={{
                p: 4,
                borderRadius: 4
              }}
            >
              <Typography
                variant="h6"
                gutterBottom
              >
                {card.title}
              </Typography>

              <Typography
                color="primary"
                fontWeight="bold"
              >
                {card.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Box mt={5}>
        <Typography variant="h5">
          Recent Conversations
        </Typography>

        <Paper
          sx={{
            mt: 2,
            p: 3
          }}
        >
          No conversations yet.
        </Paper>
      </Box>
    </>
  );
}

export default DashboardPage;