import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    tailwindcss(),
    federation({
      name: "authService",
      filename: "remoteEntry.js",
      exposes: {
        "./LoginForm": "./src/components/organisms/LoginForm.ts",
        "./UserMenu": "./src/components/organisms/UserMenu.ts",
        "./manifest": "./src/manifest.ts",
      },
      shared: [],
    }),
  ],
  build: { target: "esnext" },
  server: { port: 5001, host: "127.0.0.1" },
  preview: { port: 5001, host: "127.0.0.1" },
});
