import axios, { AxiosError } from "axios";

export async function askBedrock(question: string): Promise<string> {
    const modelId = process.env.BEDROCK_MODEL_ID;
    const region = process.env.AWS_REGION || "us-east-1";
    const token = process.env.AWS_BEARER_TOKEN_BEDROCK;

    if (!modelId) {
        throw new Error("BEDROCK_MODEL_ID is not configured.");
    }

    if (!token) {
        throw new Error("AWS_BEARER_TOKEN_BEDROCK is not configured.");
    }

    const endpoint = `https://bedrock-runtime.${region}.amazonaws.com/model/${modelId}/converse`;

    try {
        const response = await axios.post(
            endpoint,
            {
                messages: [
                    {
                        role: "user",
                        content: [
                            {
                                text: question
                            }
                        ]
                    }
                ],
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
                timeout: 60000
            }
        );

        console.log(
            "Bedrock Response:",
            JSON.stringify(response.data, null, 2)
        );

        const content = response.data?.output?.message?.content;

        if (
            Array.isArray(content) &&
            content.length > 0 &&
            typeof content[0]?.text === "string"
        ) {
            return content[0].text;
        }

        throw new Error(
            `Unexpected Bedrock response:\n${JSON.stringify(
                response.data,
                null,
                2
            )}`
        );
    } catch (err) {
        if (axios.isAxiosError(err)) {
            const axiosError = err as AxiosError<any>;

            console.error(
                "Bedrock Error Response:",
                JSON.stringify(axiosError.response?.data, null, 2)
            );

            throw new Error(
                axiosError.response?.data?.message ||
                axiosError.response?.data?.error ||
                axiosError.message ||
                "Bedrock request failed."
            );
        }

        throw err;
    }
}