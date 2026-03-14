import "./styles.css";
import { createApp, type App } from "vue";
import CartPage from "./components/CartPage.vue";
import MiniCart from "./components/MiniCart.vue";
import CheckoutPage from "./components/CheckoutPage.vue";
import { registerMFE } from "shared";

// CartPage mount/unmount adapter
let cartPageApp: App | null = null;

registerMFE("cart-service/CartPage", {
  mount(container: HTMLElement) {
    cartPageApp = createApp(CartPage);
    cartPageApp.mount(container);
  },
  unmount() {
    if (cartPageApp) {
      cartPageApp.unmount();
      cartPageApp = null;
    }
  },
});

// CheckoutPage mount/unmount adapter
let checkoutPageApp: App | null = null;

registerMFE("cart-service/CheckoutPage", {
  mount(container: HTMLElement) {
    checkoutPageApp = createApp(CheckoutPage);
    checkoutPageApp.mount(container);
  },
  unmount() {
    if (checkoutPageApp) {
      checkoutPageApp.unmount();
      checkoutPageApp = null;
    }
  },
});

// MiniCart mount/unmount adapter
let miniCartApp: App | null = null;

registerMFE("cart-service/MiniCart", {
  mount(container: HTMLElement) {
    miniCartApp = createApp(MiniCart);
    miniCartApp.mount(container);
  },
  unmount() {
    if (miniCartApp) {
      miniCartApp.unmount();
      miniCartApp = null;
    }
  },
});
