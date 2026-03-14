import type { RemoteManifest } from "shared";

export const manifest: RemoteManifest = {
  name: "authService",
  routes: [],
  headerWidgets: [
    { name: "user-menu", exposedModule: "./UserMenu" },
  ],
};
