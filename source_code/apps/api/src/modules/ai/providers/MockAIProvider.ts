import { AIProvider } from "./AIProvider.js";
import { ChatRequest } from "./../dto/ChatRequest.js";

export class MockProvider implements AIProvider {

    async chat(request: ChatRequest): Promise<string> {

        const last =
            request.messages[
                request.messages.length - 1
            ];

        return `
Mock Response

Question:

${last.content}

Language:

${request.language}

Amazon Bedrock integration is coming next.
`;
    }

}