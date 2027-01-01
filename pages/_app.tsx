import { ApolloProvider } from "@apollo/client/react";
import { useState } from "react";
import { createClient } from "@/apollo/client";
import "swiper/css";
import type { AppProps } from "next/app";
import { AppCacheProvider } from "@mui/material-nextjs/v16-pagesRouter";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { light } from "@/scss/MaterialTheme";
import { SavedProvider } from "@/libs/saved";
import "@fontsource-variable/manrope";
import "@/styles/globals.css";

export default function App(props: AppProps) {
  const [client] = useState(createClient);
  const { Component, pageProps } = props;
  return (
    <AppCacheProvider {...props}>
      <ThemeProvider theme={light}>
        <CssBaseline />
        <ApolloProvider client={client}>
          <SavedProvider>
            <Component {...pageProps} />
          </SavedProvider>
        </ApolloProvider>
      </ThemeProvider>
    </AppCacheProvider>
  );
}
