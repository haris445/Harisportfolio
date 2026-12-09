import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative asset paths, so the build works at any address, including GitHub Pages
  // (https://haris445.github.io/Harisportfolio/), without hard-coding the repo name.
  base: "./",
});
