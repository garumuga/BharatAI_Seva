import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Box
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

const TopBar = () => {
  return (
    <AppBar
      position="static"
      color="inherit"
      elevation={1}
    >
      <Toolbar>

        <Typography
          variant="h6"
          sx={{ flexGrow: 1 }}
        >
          BharatAI Seva
        </Typography>

        <IconButton>

          <NotificationsIcon />

        </IconButton>

        <Box ml={2}>

          <Avatar>

            G

          </Avatar>

        </Box>

      </Toolbar>
    </AppBar>
  );
}

export default TopBar;