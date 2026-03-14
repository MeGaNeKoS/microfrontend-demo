import type { Product, User } from "./types";

export type EventMap = {
  "auth:login": { user: User };
  "auth:logout": {};
  "cart:add": { product: Product };
  "cart:remove": { productId: number };
  "cart:update": { productId: number; quantity: number };
  "cart:cleared": {};
  "cart:count-changed": { count: number };
  "navigate": { path: string };
};

export const EventBus = {
  emit<K extends keyof EventMap>(event: K, detail: EventMap[K]): void {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new CustomEvent(event, { detail }));
  },
  on<K extends keyof EventMap>(
    event: K,
    handler: (detail: EventMap[K]) => void
  ): () => void {
    if (typeof window === "undefined") return () => {};
    const listener = ((e: CustomEvent) => handler(e.detail)) as EventListener;
    window.addEventListener(event, listener);
    return () => window.removeEventListener(event, listener);
  },
};
