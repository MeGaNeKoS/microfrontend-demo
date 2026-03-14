import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    tailwindcss(),
    federation({
      name: "productService",
      filename: "remoteEntry.js",
      exposes: {
        "./ProductCatalog": "./src/components/organisms/ProductCatalog.ts",
        "./ProductDetail": "./src/components/organisms/ProductDetail.ts",
        "./manifest": "./src/manifest.ts",
      },
      shared: [],
    }),
  ],
  build: { target: "esnext" },
  server: { port: 5002, host: "127.0.0.1" },
  preview: { port: 5002, host: "127.0.0.1" },
});
