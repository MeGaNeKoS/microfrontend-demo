import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    tailwindcss(),
    federation({
      name: "cartService",
      filename: "remoteEntry.js",
      exposes: {
        "./CartPage": "./src/components/organisms/CartPage.ts",
        "./CheckoutPage": "./src/components/organisms/CheckoutPage.ts",
        "./MiniCart": "./src/components/organisms/MiniCart.ts",
        "./manifest": "./src/manifest.ts",
      },
      shared: [],
    }),
  ],
  build: { target: "esnext" },
  server: { port: 5003, host: "127.0.0.1" },
  preview: { port: 5003, host: "127.0.0.1" },
});
