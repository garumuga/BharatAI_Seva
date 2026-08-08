import { useState } from "react";

import {
    Box,
    TextField,
    Button
} from "@mui/material";

interface Props {

    onSend: (
        message: string
    ) => void;

}

const ChatInput = ({

    onSend

}: Props) => {

    const [text, setText] =
        useState("");

    const handleKeyDown = (
        event: React.KeyboardEvent<HTMLInputElement>
    ) => {
        if (event.key === "Enter" && text.trim()) {
            onSend(text);
            setText("");
        }
    };

    return (

        <Box
            display="flex"
            gap={2}
            p={2}
        >

            <TextField
                fullWidth
                placeholder="Ask BharatAI Seva..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={handleKeyDown}
            />

            <Button

                variant="contained"

                onClick={() => {

                    if (!text.trim())
                        return;

                    onSend(text);

                    setText("");

                }}

            >

                Send

            </Button>

        </Box>

    );

}

export default ChatInput;