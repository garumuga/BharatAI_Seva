import {
    List,
    ListItemButton,
    ListItemText,
    Typography
} from "@mui/material";

const ConversationList = () => {

    const history = [
        "Ayushman Bharat",
        "PM Kisan",
        "Passport Renewal"
    ];

    return (

        <>
            <Typography
                variant="h6"
                sx={{ p: 2 }}
            >
                Recent Chats
            </Typography>

            <List>

                {history.map((item) => (

                    <ListItemButton key={item}>

                        <ListItemText
                            primary={item}
                        />

                    </ListItemButton>

                ))}

            </List>

        </>

    );

}

export default ConversationList;