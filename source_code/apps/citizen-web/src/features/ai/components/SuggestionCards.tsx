import { Box, Button } from "@mui/material";

interface Props {
  onSelect: (text: string) => void;
}

const suggestions = [
  "What is Ayushman Bharat?",
  "Find government schemes for farmers",
  "How to apply for a passport?",
  "Explain UPI safety tips"
];

const SuggestionCards = ({ onSelect }: Props) => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        flexWrap: "wrap",
        p: 2
      }}
    >
      {suggestions.map((item) => (
        <Button
          key={item}
          variant="outlined"
          onClick={() => onSelect(item)}
        >
          {item}
        </Button>
      ))}
    </Box>
  );
}

export default SuggestionCards;