import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Global styles first, so each component's CSS can override them (same order as the original page).
import "./styles/global.css";
import App from "./App.jsx";

// A refresh always starts at the top of the page you're on:
// - don't let the browser put back the old scroll position,
// - drop a leftover section hash (e.g. "#services" from a navbar click) so it doesn't jump there.
// Page routes like "#/about" or "#/project/nexcore" are kept, so they still open that page.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (location.hash && !location.hash.startsWith("#/")) {
  history.replaceState(null, "", location.pathname + location.search);
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
