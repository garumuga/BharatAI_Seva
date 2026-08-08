import { create } from "zustand";
import { ChatMessage } from "../features/ai/types/ChatMessage";

interface ChatState {
    messages: ChatMessage[];
    loading: boolean;

    setLoading: (loading: boolean) => void;

    addMessage: (message: ChatMessage) => void;

    clearChat: () => void;
}

export const useChatStore = create<ChatState>((set) => ({

    messages: [],

    loading: false,

    setLoading: (loading) =>
        set({ loading }),

    addMessage: (message) =>
        set((state) => ({
            messages: [...state.messages, message]
        })),

    clearChat: () =>
        set({
            messages: []
        })

}));

export default useChatStore;