import { EventBus } from "shared";
import type { Product } from "shared";

interface AddToCartButtonProps {
  product: Product;
  size?: "sm" | "lg";
}

export function createAddToCartButton({ product, size = "sm" }: AddToCartButtonProps): HTMLButtonElement {
  const sizes = {
    sm: "py-2 px-5 border-none rounded-lg cursor-pointer text-sm font-medium transition-colors duration-200 bg-[#e94560] text-white hover:bg-[#d63d56]",
    lg: "py-3 px-8 border-none rounded-lg cursor-pointer text-base font-semibold bg-[#e94560] text-white transition-colors duration-200 hover:bg-[#d63d56]",
  };
  const btn = document.createElement("button");
  btn.className = sizes[size];
  btn.textContent = "Add to Cart";
  btn.addEventListener("click", () => {
    EventBus.emit("cart:add", { product });
  });
  return btn;
}
