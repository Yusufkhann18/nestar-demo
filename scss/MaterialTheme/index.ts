import { createTheme } from "@mui/material/styles";

import typography from "./typography";
import shadows from "./shadow";
import type { Shadows } from "@mui/material/styles";
export const light = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#d84d39", contrastText: "#fff" },
    text: { primary: "#172721", secondary: "#606d68" },
  },
  shadows: shadows as Shadows,
  typography: {
    ...typography,
    fontFamily: '"Manrope Variable", sans-serif',
    button: { textTransform: "none", fontWeight: 700 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 32, padding: "10px 20px" } },
    },
  },
});
