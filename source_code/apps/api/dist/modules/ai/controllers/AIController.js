import { askBedrock } from "../services/bedrock.service.js";
export async function chat(req, res) {
    try {
        const question = req.body.messages[0].content;
        const answer = await askBedrock(question);
        res.json({
            success: true,
            answer
        });
    }
    catch (error) {
        console.error(error.response?.data);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
//# sourceMappingURL=AIController.js.map