import type { Product } from "@microshop/shared";

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    image: "\uD83C\uDFA7",
    description:
      "Premium noise-cancelling wireless headphones with 30-hour battery life.",
    category: "Audio",
    rating: 4.5,
    inStock: true,
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    price: 129.99,
    image: "\u2328\uFE0F",
    description: "RGB mechanical keyboard with Cherry MX switches.",
    category: "Peripherals",
    rating: 4.8,
    inStock: true,
  },
  {
    id: 3,
    name: "USB-C Hub",
    price: 49.99,
    image: "\uD83D\uDD0C",
    description:
      "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader.",
    category: "Accessories",
    rating: 4.2,
    inStock: true,
  },
  {
    id: 4,
    name: "Webcam HD",
    price: 89.99,
    image: "\uD83D\uDCF7",
    description:
      "1080p HD webcam with auto-focus and noise-cancelling mic.",
    category: "Peripherals",
    rating: 4.0,
    inStock: true,
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    price: 59.99,
    image: "\uD83D\uDD0A",
    description:
      "Portable waterproof Bluetooth speaker with 12-hour battery.",
    category: "Audio",
    rating: 3.8,
    inStock: false,
  },
  {
    id: 6,
    name: "Laptop Stand",
    price: 39.99,
    image: "\uD83D\uDCBB",
    description:
      "Adjustable aluminum laptop stand for ergonomic positioning.",
    category: "Accessories",
    rating: 4.3,
    inStock: true,
  },
  {
    id: 7,
    name: "Wireless Mouse",
    price: 34.99,
    image: "\uD83D\uDDB1\uFE0F",
    description: "Ergonomic wireless mouse with precision tracking.",
    category: "Peripherals",
    rating: 4.6,
    inStock: true,
  },
  {
    id: 8,
    name: "Monitor Light Bar",
    price: 44.99,
    image: "\uD83D\uDCA1",
    description: "LED monitor light bar to reduce eye strain.",
    category: "Accessories",
    rating: 4.1,
    inStock: true,
  },
];

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getCategories(): string[] {
  return [...new Set(products.map((p) => p.category))];
}
