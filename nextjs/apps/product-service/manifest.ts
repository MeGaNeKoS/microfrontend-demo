import type { RemoteManifest } from "@microshop/shared";

export const manifest: RemoteManifest = {
  name: "productService",
  routes: [
    {
      path: "/products",
      label: "Products",
      icon: "\uD83D\uDCE6",
      exposedModule: "./ProductCatalog",
    },
  ],
  headerWidgets: [],
};

export default manifest;
