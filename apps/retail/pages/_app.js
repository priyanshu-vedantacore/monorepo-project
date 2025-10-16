import React from "react";
import { ThemeProvider } from "@myorg/ui";

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider>
      <Component {...pageProps} />
    </ThemeProvider>
  );
}

