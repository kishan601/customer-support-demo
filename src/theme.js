import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#10a37f"
    },
    secondary: {
      main: "#5b5bd6"
    },
    background: {
      default: "#f3f4f6",
      paper: "#ffffff"
    }
  },
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", Arial, sans-serif',
    h1: { fontWeight: 700, letterSpacing: "-0.5px" },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 600 }
  },
  shape: {
    borderRadius: 14
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow:
            "0 2px 8px rgba(2,12,27,0.06), 0 12px 24px rgba(2,12,27,0.05)"
        }
      }
    },
    MuiButton: {
      defaultProps: {
        variant: "contained"
      },
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 12
        }
      }
    }
  }
});

export default theme;
