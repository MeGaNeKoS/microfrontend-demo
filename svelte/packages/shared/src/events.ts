import type { Product, User } from './types';

export type EventMap = {
  'auth:login': { user: User };
  'auth:logout': {};
  'cart:add': { product: Product; quantity?: number };
  'cart:remove': { productId: string };
  'cart:update': { productId: string; quantity: number };
  'cart:cleared': {};
  'cart:count-changed': { count: number };
  'navigate': { path: string };
};

export type EventName = keyof EventMap;

export const EventBus = {
  emit<K extends EventName>(event: K, detail: EventMap[K]): void {
    window.dispatchEvent(new CustomEvent(event, { detail }));
  },

  on<K extends EventName>(event: K, handler: (detail: EventMap[K]) => void): () => void {
    const listener = (e: Event) => {
      handler((e as CustomEvent).detail);
    };
    window.addEventListener(event, listener);
    return () => window.removeEventListener(event, listener);
  },

  off<K extends EventName>(event: K, handler: (detail: EventMap[K]) => void): void {
    window.removeEventListener(event, handler as EventListener);
  },
};
