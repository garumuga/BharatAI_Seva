export class MockProvider {
    async chat(request) {
        const last = request.messages[request.messages.length - 1];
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
//# sourceMappingURL=MockAIProvider.js.map