import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// `base` is driven by an env var so the same build works on Vercel/Netlify
// (base "/") and GitHub Pages (base "/<repo-name>/"). See README for details.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || "/",
}));
