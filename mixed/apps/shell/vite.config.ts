import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
  server: {
    port: 7000,
    host: "127.0.0.1",
    cors: true,
  },
  preview: {
    host: "127.0.0.1",
  },
});
