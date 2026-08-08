import { Box } from "@mui/material";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";
import { ChatMessage as Message } from "../types/ChatMessage";

interface Props {
  messages: Message[];
  loading: boolean;
}

const ChatWindow = ({ messages, loading }: Props) => {
  return (
    <Box
      sx={{
        flex: 1,
        overflowY: "auto",
        p: 3,
        display: "flex",
        flexDirection: "column",
        gap: 2
      }}
    >
      {messages.length === 0 && (
        <Box
          sx={{
            textAlign: "center",
            mt: 10,
            color: "text.secondary"
          }}
        >
          <h2>Welcome to BharatAI Seva 🇮🇳</h2>

          <p>Try asking:</p>

          <p>• What is Ayushman Bharat?</p>

          <p>• PM Kisan eligibility</p>

          <p>• Diabetes diet</p>

          <p>• UPI safety tips</p>
        </Box>
      )}

      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}

      {loading && <TypingIndicator />}
    </Box>
  );
}

export default ChatWindow;