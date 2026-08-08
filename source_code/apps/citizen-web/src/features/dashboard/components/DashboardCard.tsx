import {
  Card,
  CardContent,
  Typography,
  Box,
  Button
} from "@mui/material";

import { useNavigate } from "react-router-dom";

interface Props {

  title: string;

  description: string;

  icon: React.ReactNode;

  color: string;

  route: string;

}

export default function DashboardCard({

  title,

  description,

  icon,

  color,

  route

}: Props) {

  const navigate = useNavigate();

  return (

    <Card
      elevation={4}
      sx={{
        borderRadius: 4,
        height: "100%",
        transition: ".3s",
        "&:hover": {
          transform: "translateY(-6px)"
        }
      }}
    >

      <CardContent>

        <Box
          color={color}
          mb={2}
        >
          {icon}
        </Box>

        <Typography
          variant="h6"
          gutterBottom
        >
          {title}
        </Typography>

        <Typography
          color="text.secondary"
          mb={3}
        >
          {description}
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate(route)}
        >
          Open
        </Button>

      </CardContent>

    </Card>

  );

}