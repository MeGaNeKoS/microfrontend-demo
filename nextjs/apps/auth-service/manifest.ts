import type { RemoteManifest } from "@microshop/shared";

export const manifest: RemoteManifest = {
  name: "authService",
  routes: [],
  headerWidgets: [{ name: "user-menu", exposedModule: "./UserMenu" }],
};

export default manifest;
