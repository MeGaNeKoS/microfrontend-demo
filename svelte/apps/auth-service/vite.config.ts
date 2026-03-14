import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig({
  plugins: [
    tailwindcss(),
    svelte(),
    federation({
      name: 'authService',
      filename: 'remoteEntry.js',
      exposes: {
        './LoginForm': './src/lib/components/organisms/LoginForm.svelte',
        './UserMenu': './src/lib/components/organisms/UserMenu.svelte',
        './manifest': './src/manifest.ts',
      },
      shared: [],
    }),
  ],
  server: {
    port: 4001,
    strictPort: true,
    host: '127.0.0.1',
  },
  preview: {
    port: 4001,
    strictPort: true,
    host: '127.0.0.1',
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});
