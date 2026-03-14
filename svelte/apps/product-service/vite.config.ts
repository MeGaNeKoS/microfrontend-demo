import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    tailwindcss(),
    svelte(),
    federation({
      name: 'productService',
      filename: 'remoteEntry.js',
      exposes: {
        './ProductCatalog': './src/lib/components/organisms/ProductCatalog.svelte',
        './ProductDetail': './src/lib/components/organisms/ProductDetail.svelte',
        './manifest': './src/manifest.ts',
      },
      shared: [],
    }),
  ],
  server: {
    port: 4002,
    strictPort: true,
    host: '127.0.0.1',
  },
  preview: {
    port: 4002,
    strictPort: true,
    host: '127.0.0.1',
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});
