import type { RemoteManifest } from "shared";

export const manifest: RemoteManifest = {
  name: "cartService",
  routes: [
    { path: "/cart", label: "Cart", icon: "\u{1F6D2}", exposedModule: "./CartPage" },
  ],
  headerWidgets: [
    { name: "mini-cart", exposedModule: "./MiniCart" },
  ],
};
