import { AIProvider } from "./AIProvider";

import { ChatMessage } from "../types/ChatMessage";

export default class MockProvider implements AIProvider {

    async chat(
        messages: ChatMessage[]
    ): Promise<string> {

        const question =
            messages[messages.length - 1].content;

        return `You asked:

${question}

This response is currently coming from Mock AI.

Later Amazon Bedrock will answer this question.
`;

    }

}