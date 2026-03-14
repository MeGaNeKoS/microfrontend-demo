import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import federation from "@originjs/vite-plugin-federation";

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
    spaFallback(),
    federation({
      name: "shell",
      remotes: {
        authService: "http://127.0.0.1:5001/assets/remoteEntry.js",
        productService: "http://127.0.0.1:5002/assets/remoteEntry.js",
        cartService: "http://127.0.0.1:5003/assets/remoteEntry.js",
      },
      shared: [],
    }),
  ],
  build: { target: "esnext" },
  server: { port: 5000, host: "127.0.0.1" },
  preview: { port: 5000, host: "127.0.0.1" },
});
