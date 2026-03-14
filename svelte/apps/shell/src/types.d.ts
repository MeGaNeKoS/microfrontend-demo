declare module 'authService/LoginForm' {
  import type { SvelteComponent } from 'svelte';
  const component: typeof SvelteComponent;
  export default component;
}

declare module 'authService/UserMenu' {
  import type { SvelteComponent } from 'svelte';
  const component: typeof SvelteComponent;
  export default component;
}

declare module 'authService/manifest' {
  import type { RemoteManifest } from 'shared';
  const manifest: RemoteManifest;
  export default manifest;
}

declare module 'productService/ProductCatalog' {
  import type { SvelteComponent } from 'svelte';
  const component: typeof SvelteComponent;
  export default component;
}

declare module 'productService/ProductDetail' {
  import type { SvelteComponent } from 'svelte';
  const component: typeof SvelteComponent;
  export default component;
}

declare module 'productService/manifest' {
  import type { RemoteManifest } from 'shared';
  const manifest: RemoteManifest;
  export default manifest;
}

declare module 'cartService/CartPage' {
  import type { SvelteComponent } from 'svelte';
  const component: typeof SvelteComponent;
  export default component;
}

declare module 'cartService/CheckoutPage' {
  import type { SvelteComponent } from 'svelte';
  const component: typeof SvelteComponent;
  export default component;
}

declare module 'cartService/MiniCart' {
  import type { SvelteComponent } from 'svelte';
  const component: typeof SvelteComponent;
  export default component;
}

declare module 'cartService/manifest' {
  import type { RemoteManifest } from 'shared';
  const manifest: RemoteManifest;
  export default manifest;
}

declare module 'cartService/cart-store' {
  export function initCartListeners(): void;
  export function addItem(product: any, quantity?: number): void;
  export function removeItem(productId: string): void;
  export function updateQuantity(productId: string, quantity: number): void;
  export function clearCart(): void;
  export function getCount(): number;
  export function getTotal(): number;
  export function getItems(): any[];
}
