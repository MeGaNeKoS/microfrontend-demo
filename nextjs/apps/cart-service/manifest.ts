import type { RemoteManifest } from "@microshop/shared";

export const manifest: RemoteManifest = {
  name: "cartService",
  routes: [
    {
      path: "/cart",
      label: "Cart",
      icon: "\uD83D\uDED2",
      exposedModule: "./CartPage",
    },
    {
      path: "/checkout",
      label: "Checkout",
      icon: "\uD83D\uDCB3",
      exposedModule: "./CheckoutPage",
      hidden: true,
    },
  ],
  headerWidgets: [{ name: "mini-cart", exposedModule: "./MiniCart" }],
};

export default manifest;
