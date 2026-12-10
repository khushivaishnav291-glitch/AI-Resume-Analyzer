
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    allowedHosts: ["ai-resume-analyzer-1.onrender.com"],
    proxy: {
      "/api": "http://localhost:5000",
    },
  },
});
