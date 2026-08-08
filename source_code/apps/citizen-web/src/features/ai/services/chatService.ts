import api from "../../../services/api";
import { ChatMessage } from "../types/ChatMessage";

export async function sendChat(messages: ChatMessage[]) {

  const response = await api.post("/ai/chat", {
    language: "English",
    messages
  });

  return response.data.answer;
}