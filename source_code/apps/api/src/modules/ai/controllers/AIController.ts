import { Request, Response } from "express";
import { askBedrock } from "../services/bedrock.service.js";


export async function chat(
    req: Request,
    res: Response
) {

    try {

        const question =
            req.body.question;

        const answer =
            await askBedrock(question);

        res.json({

            success: true,

            answer

        });

    }

    catch (error: any) {

        console.error(error.response?.data);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

}