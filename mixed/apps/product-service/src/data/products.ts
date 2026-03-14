import type { Product } from "shared";

export const products: Product[] = [
  { id: 1, name: "Wireless Headphones", price: 79.99, image: "\u{1F3A7}", description: "Premium noise-cancelling headphones with 30hr battery.", category: "Audio", rating: 4.5, inStock: true },
  { id: 2, name: "Mechanical Keyboard", price: 129.99, image: "\u2328\uFE0F", description: "RGB mechanical keyboard with Cherry MX switches.", category: "Peripherals", rating: 4.8, inStock: true },
  { id: 3, name: "USB-C Hub", price: 49.99, image: "\u{1F50C}", description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card.", category: "Accessories", rating: 4.2, inStock: true },
  { id: 4, name: "Webcam HD", price: 59.99, image: "\u{1F4F7}", description: "1080p webcam with auto-focus and noise-cancelling mic.", category: "Peripherals", rating: 4.0, inStock: true },
  { id: 5, name: "Bluetooth Speaker", price: 39.99, image: "\u{1F50A}", description: "Portable waterproof Bluetooth speaker.", category: "Audio", rating: 3.8, inStock: false },
  { id: 6, name: "Monitor Stand", price: 29.99, image: "\u{1F5A5}\uFE0F", description: "Adjustable aluminum monitor stand with cable management.", category: "Accessories", rating: 4.3, inStock: true },
  { id: 7, name: "Wireless Mouse", price: 34.99, image: "\u{1F5B1}\uFE0F", description: "Ergonomic wireless mouse with silent clicks.", category: "Peripherals", rating: 4.6, inStock: true },
  { id: 8, name: "Desk Lamp", price: 44.99, image: "\u{1F4A1}", description: "LED desk lamp with adjustable brightness and color temperature.", category: "Accessories", rating: 4.1, inStock: true },
];

export function getProductById(id: number): Product | undefined {
  return products.find(p => p.id === id);
}

export function getCategories(): string[] {
  return [...new Set(products.map(p => p.category))];
}
