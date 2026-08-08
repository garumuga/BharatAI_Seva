import axios from "axios";

const MODEL_ID = process.env.BEDROCK_MODEL_ID!;
const REGION = process.env.AWS_REGION!;
const TOKEN = process.env.AWS_BEARER_TOKEN_BEDROCK!;

export async function askBedrock(question: string) {

    const endpoint =
        `https://bedrock-runtime.${REGION}.amazonaws.com/model/${MODEL_ID}/converse`;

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
            inferenceConfig: {
                temperature: 0.2,
                maxTokens: 1024
            }
        },

        {
            headers: {
                Authorization: `Bearer ${TOKEN}`,
                "Content-Type": "application/json"
            }
        }

    );

    return response.data.output.message.content[0].text;

}