import { Box, Typography } from "@mui/material";
import ChatWindow from "../components/ChatWindow";
import ChatInput from "../components/ChatInput";
import useChat from "../hooks/useChat";
import SuggestionCards from "../components/SuggestionCards.tsx";

const ChatPage = () => {
  const { messages, loading, ask } = useChat();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "calc(100vh - 64px)",
        backgroundColor: "#f5f7fb"
      }}
    >
      <Box
        sx={{
          p: 2,
          borderBottom: "1px solid #e0e0e0",
          backgroundColor: "#fff"
        }}
      >
        <Typography variant="h5" fontWeight="bold">
          🤖 BharatAI Assistant
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Ask about healthcare, government schemes, finance, or any public service.
        </Typography>
      </Box>
      <SuggestionCards onSelect={ask} />
      <ChatWindow messages={messages} loading={loading} />

      <ChatInput onSend={ask} />
    </Box>
  );
}

export default ChatPage;