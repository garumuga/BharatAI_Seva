import { ChatRequest } from "../dto/ChatRequest.js";

export interface AIProvider {

    chat(request: ChatRequest): Promise<string>;

}