import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#FF9933"
    },
    secondary: {
      main: "#138808"
    },
    background: {
      default: "#F5F7FB"
    }
  },

  typography: {
    fontFamily: [
      "Inter",
      "Roboto",
      "Segoe UI",
      "Arial",
      "sans-serif"
    ].join(","),

    h4: {
      fontWeight: 700
    },

    h5: {
      fontWeight: 600
    }
  },

  shape: {
    borderRadius: 12
  }
});

export default theme;