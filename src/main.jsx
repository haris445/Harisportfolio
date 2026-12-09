import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Global styles first, so each component's CSS can override them (same order as the original page).
import "./styles/global.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
