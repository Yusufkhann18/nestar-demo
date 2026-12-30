import type { AppProps } from "next/app";
import { AppCacheProvider } from "@mui/material-nextjs/v16-pagesRouter";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { light } from "@/scss/MaterialTheme";
import { SavedProvider } from "@/libs/saved";
import "@fontsource-variable/manrope";
import "@/styles/globals.css";

export default function App(props: AppProps) {
  const { Component, pageProps } = props;
  return (
    <AppCacheProvider {...props}>
      <ThemeProvider theme={light}>
        <CssBaseline />
        <SavedProvider>
          <Component {...pageProps} />
        </SavedProvider>
      </ThemeProvider>
    </AppCacheProvider>
  );
}
