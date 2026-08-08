import {
    CircularProgress,
    Box
} from "@mui/material";

export default function TypingIndicator() {

    return (

        <Box
            py={2}
        >

            <CircularProgress
                size={22}
            />

        </Box>

    );

}