import type { RemoteManifest } from "shared";
export const manifest: RemoteManifest = {
  name: "authService",
  routes: [],  // Login is a dedicated page handled by the shell, not a nav route
  headerWidgets: [
    { name: "user-menu", exposedModule: "./UserMenu" },
  ],
};
