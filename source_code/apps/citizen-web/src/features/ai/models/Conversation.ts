import { ChatMessage } from "../types/ChatMessage";

export interface Conversation {

    id: string;

    title: string;

    language: string;

    createdAt: string;

    updatedAt: string;

    messages: ChatMessage[];

}