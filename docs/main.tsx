import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ModeProvider } from "../src";
import { App } from "./App";
import "./docs.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ModeProvider>
      <App />
    </ModeProvider>
  </StrictMode>,
);
