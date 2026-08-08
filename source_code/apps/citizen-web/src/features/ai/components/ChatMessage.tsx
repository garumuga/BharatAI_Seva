import {
    Paper,
    Typography
} from "@mui/material";

import { ChatMessage as Message } from "../types/ChatMessage";

interface Props {

    message: Message;

}

const ChatMessage = ({

    message

}: Props) => {

    const isUser =
        message.role === "user";

    return (

        <Paper

            sx={{

                p: 2,

                mb: 2,

                maxWidth: "75%",

                ml: isUser ? "auto" : 0,

                bgcolor: isUser
                    ? "#FF9933"
                    : "#ffffff",

                color: isUser
                    ? "#ffffff"
                    : "#000000"

            }}

        >

            <Typography>

                {message.content}

            </Typography>

        </Paper>

    );

}

export default ChatMessage;