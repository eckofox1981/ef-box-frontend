import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "../EFbox/src/main/resources/static", // or wherever your backend is
    emptyOutDir: true, // clean before building
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:8081", // your Spring Boot port
        changeOrigin: true,
      },
    },
  },
});
