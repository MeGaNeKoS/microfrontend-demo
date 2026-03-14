import type { RemoteManifest } from "shared";

export const manifest: RemoteManifest = {
  name: "cartService",
  routes: [
    { path: "/cart", label: "Cart", icon: "\u{1F6D2}", exposedModule: "./CartPage" },
    { path: "/checkout", label: "Checkout", icon: "\u{1F4B3}", exposedModule: "./CheckoutPage", hidden: true },
  ],
  headerWidgets: [
    { name: "mini-cart", exposedModule: "./MiniCart" },
  ],
};
