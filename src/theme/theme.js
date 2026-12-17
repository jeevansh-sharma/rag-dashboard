
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#7895F5",
    },
    background: {
      default: "#0B0D12",
      paper: "#141821",
    },
    text: {
      primary: "#E8EAF0",
      secondary: "#929BAD",
    },
    divider: "#272D39",
  },

  typography: {
    fontFamily: '"Inter", sans-serif',
    h5: {
      fontWeight: 650,
      letterSpacing: "0.5px",
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 10,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          boxShadow: "none",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
  },
});

export default theme;
