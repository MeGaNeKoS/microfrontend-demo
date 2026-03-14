declare module "authService/LoginForm" {
  export function mount(container: HTMLElement): void;
  export function unmount(): void;
}
declare module "authService/UserMenu" {
  export function mount(container: HTMLElement): void;
  export function unmount(): void;
}
declare module "authService/manifest" {
  import type { RemoteManifest } from "shared";
  export const manifest: RemoteManifest;
}
declare module "productService/ProductCatalog" {
  export function mount(container: HTMLElement): void;
  export function unmount(): void;
}
declare module "productService/ProductDetail" {
  export function mount(container: HTMLElement, productId: number): void;
  export function unmount(): void;
}
declare module "productService/manifest" {
  import type { RemoteManifest } from "shared";
  export const manifest: RemoteManifest;
}
declare module "cartService/CartPage" {
  export function mount(container: HTMLElement): void;
  export function unmount(): void;
}
declare module "cartService/CheckoutPage" {
  export function mount(container: HTMLElement): void;
  export function unmount(): void;
}
declare module "cartService/MiniCart" {
  export function mount(container: HTMLElement): void;
  export function unmount(): void;
}
declare module "cartService/manifest" {
  import type { RemoteManifest } from "shared";
  export const manifest: RemoteManifest;
}
