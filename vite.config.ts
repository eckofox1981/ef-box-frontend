import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    https: {
      key: fs.readFileSync("./key.pem"),
      cert: fs.readFileSync("./cert.pem"),
    },
    proxy: {
      "/api": {
        target: "https://localhost:8081",
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: "../EFbox/src/main/resources/static",
    emptyOutDir: true, // wipes the folder before each build — careful if other files live there
  },
});
