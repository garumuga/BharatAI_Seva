import { ChatMessage } from "../types/ChatMessage.js";

export interface ChatRequest {

    language: string;

    messages: ChatMessage[];

}