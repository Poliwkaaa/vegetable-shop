import * as React from "react";
import { createRoot } from "react-dom/client";
import { MantineProvider } from "@mantine/core";
import { CartProvider } from "./context/CartContext";
import "@mantine/core/styles.css";
import { theme } from "./theme";
import App from "./app/App";

createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <MantineProvider theme={theme}>
      <CartProvider>
        <App />
      </CartProvider>
    </MantineProvider>
  </React.StrictMode>
);
