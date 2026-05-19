import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider as StyledThemeProvider } from "styled-components";

import { App } from "./App";
import "./index.css";
import { theme } from "./theme";

const client = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={client}>
      <MuiThemeProvider theme={theme}>
        <StyledThemeProvider theme={theme}>
          <App />
        </StyledThemeProvider>
      </MuiThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
);
