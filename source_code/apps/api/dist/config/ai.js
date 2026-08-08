export const AI_CONFIG = {
    provider: process.env.AI_PROVIDER || "mock",
    model: process.env.AI_MODEL || "claude",
    temperature: 0.2,
    maxTokens: 2048,
    region: process.env.AWS_REGION || "us-east-1"
};
//# sourceMappingURL=ai.js.map