import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [svelte(), tailwindcss()],
  server: {
    port: 7002,
    host: "127.0.0.1",
    cors: true,
  },
  preview: {
    host: "127.0.0.1",
  },
  build: {
    lib: {
      entry: "src/mfe-entry.ts",
      name: "productService",
      fileName: "mfe-entry",
      formats: ["iife"],
    },
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});
