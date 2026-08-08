import { ChatMessage } from "../types/ChatMessage";

export interface AIProvider {

    chat(
        messages: ChatMessage[]
    ): Promise<string>;

}