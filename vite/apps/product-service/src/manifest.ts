import type { RemoteManifest } from "shared";

export const manifest: RemoteManifest = {
  name: "productService",
  routes: [
    { path: "/products", label: "Products", icon: "\uD83D\uDCE6", exposedModule: "./ProductCatalog" },
  ],
  headerWidgets: [],
};
