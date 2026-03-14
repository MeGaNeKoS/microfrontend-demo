import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import federation from '@originjs/vite-plugin-federation';

function spaFallback() {
  return {
    name: 'spa-fallback',
    configurePreviewServer(server: any) {
      server.middlewares.use((req: any, res: any, next: any) => {
        if (req.url && !req.url.includes('.') && !req.url.startsWith('/assets/')) {
          req.url = '/';
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    svelte(),
    federation({
      name: 'shell',
      remotes: {
        authService: 'http://127.0.0.1:4001/assets/remoteEntry.js',
        productService: 'http://127.0.0.1:4002/assets/remoteEntry.js',
        cartService: 'http://127.0.0.1:4003/assets/remoteEntry.js',
      },
      shared: [],
    }),
    spaFallback(),
  ],
  server: {
    port: 4000,
    strictPort: true,
    host: '127.0.0.1',
  },
  preview: {
    port: 4000,
    strictPort: true,
    host: '127.0.0.1',
  },
  build: {
    target: 'esnext',
    minify: false,
    cssCodeSplit: false,
  },
});
