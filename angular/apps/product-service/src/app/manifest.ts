import type { RemoteManifest } from "shared";

export const manifest: RemoteManifest = {
  name: "productService",
  routes: [
    { path: "/products", label: "Products", icon: "\u{1F4E6}", exposedModule: "./ProductCatalog" },
  ],
  headerWidgets: [],
};
