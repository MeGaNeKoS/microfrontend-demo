import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    tailwindcss(),
    svelte(),
    federation({
      name: 'cartService',
      filename: 'remoteEntry.js',
      exposes: {
        './CartPage': './src/lib/components/organisms/CartPage.svelte',
        './CheckoutPage': './src/lib/components/organisms/CheckoutPage.svelte',
        './MiniCart': './src/lib/components/organisms/MiniCart.svelte',
        './manifest': './src/manifest.ts',
        './cart-store': './src/lib/store/cart-store.ts',
      },
      shared: [],
    }),
  ],
  server: {
    port: 4003,
    strictPort: true,
    host: '127.0.0.1',
  },
  preview: {
    port: 4003,
    strictPort: true,
    host: '127.0.0.1',
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});
