import { useChatStore } from "../../../store/chatStore";
import { sendChat } from "../services/chatService";
import { ChatMessage } from "../types/ChatMessage";

export default function useChat() {

    const {
        messages,
        loading,
        setLoading,
        addMessage
    } = useChatStore();

    const ask = async (question: string) => {

        const user: ChatMessage = {

            id: crypto.randomUUID(),

            role: "user",

            content: question,

            createdAt: new Date()

        };

        addMessage(user);

        setLoading(true);

        try {

            const answer = await sendChat([
                ...messages,
                user
            ]);

            addMessage({

                id: crypto.randomUUID(),

                role: "assistant",

                content: answer,

                createdAt: new Date()

            });

        }

        catch {

            addMessage({

                id: crypto.randomUUID(),

                role: "assistant",

                content: "Unable to reach AI service.",

                createdAt: new Date()

            });

        }

        finally {

            setLoading(false);

        }

    };

    return {

        messages,

        loading,

        ask

    };

}