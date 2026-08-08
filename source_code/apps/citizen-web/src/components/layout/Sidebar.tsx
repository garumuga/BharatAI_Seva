import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Box
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ChatIcon from "@mui/icons-material/Chat";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import PaymentsIcon from "@mui/icons-material/Payments";
import DescriptionIcon from "@mui/icons-material/Description";
import SettingsIcon from "@mui/icons-material/Settings";

import { useLocation, useNavigate } from "react-router-dom";

import ConversationList from "../../features/ai/components/ConversationList.tsx";

const drawerWidth = 260;

const menus = [
  {
    text: "Dashboard",
    icon: <DashboardIcon />,
    path: "/dashboard"
  },
  {
    text: "AI Chat",
    icon: <ChatIcon />,
    path: "/chat"
  },
  {
    text: "Healthcare",
    icon: <LocalHospitalIcon />,
    path: "/healthcare"
  },
  {
    text: "Government",
    icon: <AccountBalanceIcon />,
    path: "/government"
  },
  {
    text: "Finance",
    icon: <PaymentsIcon />,
    path: "/finance"
  },
  {
    text: "Documents",
    icon: <DescriptionIcon />,
    path: "/documents"
  },
  {
    text: "Settings",
    icon: <SettingsIcon />,
    path: "/settings"
  }
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          background: "#ffffff",
          borderRight: "1px solid #e0e0e0"
        }
      }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          color="primary"
          fontWeight={700}
        >
          BharatAI Seva
        </Typography>
      </Toolbar>

      <Divider />

      <List>
        {menus.map((menu) => (
          <ListItemButton
            key={menu.text}
            selected={location.pathname === menu.path}
            onClick={() => navigate(menu.path)}
            sx={{
              mx: 1,
              my: 0.5,
              borderRadius: 2,

              "&.Mui-selected": {
                backgroundColor: "#FFF3E0",
                color: "#FF9933",

                "& .MuiListItemIcon-root": {
                  color: "#FF9933"
                }
              }
            }}
          >
            <ListItemIcon>{menu.icon}</ListItemIcon>

            <ListItemText primary={menu.text} />
          </ListItemButton>
        ))}
      </List>

      <Divider sx={{ mt: 2 }} />

      <Box
        sx={{
          flex: 1,
          overflowY: "auto"
        }}
      >
        <ConversationList />
      </Box>

      <Divider />

      <Box
        sx={{
          p: 2
        }}
      >
        <Typography
          variant="caption"
          color="text.secondary"
        >
          BharatAI Seva v1.0
        </Typography>

        <Typography
          variant="caption"
          display="block"
          color="text.secondary"
        >
          Powered by AI
        </Typography>
      </Box>
    </Drawer>
  );
}

export default Sidebar;