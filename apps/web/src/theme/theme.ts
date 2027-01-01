import { createTheme } from "@mui/material/styles";

export const colors = {
  sidebar: "#183B3A",
  sidebarActive: "#37615C",
  sidebarText: "#DFEAE8",
  primary: "#28756B",
  painted: "#54845A",
  inProgress: "#D0A251",
  unstarted: "#B0B5B0",
  background: "#F5F5EF",
};

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: colors.primary,
    },
    success: {
      main: colors.painted,
    },
    warning: {
      main: colors.inProgress,
    },
    background: {
      default: colors.background,
      paper: "#FFFFFF",
    },
    text: {
      primary: "#202725",
      secondary: "#687570",
    },
    divider: "#E2E6E2",
  },
  shape: {
    borderRadius: 10,
  },
  typography: {
    fontFamily: [
      "Inter",
      "-apple-system",
      "BlinkMacSystemFont",
      "Segoe UI",
      "sans-serif",
    ].join(","),
    h4: {
      fontWeight: 700,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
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
