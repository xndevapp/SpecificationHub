import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Relative base: lazy chunks load relative to the importing module, and the
  // server anchors index.html's "./" URLs to the site's base path (bare host or
  // a prefix such as /docs), so one bundle serves both kinds of binding.
  base: "./",
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:8080",
    },
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
