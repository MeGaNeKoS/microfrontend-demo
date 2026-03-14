interface PriceTagProps {
  price: number;
  size?: "sm" | "md" | "lg";
}

export function createPriceTag({ price, size = "md" }: PriceTagProps): HTMLElement {
  const sizes = {
    sm: "text-gray-500 text-sm",
    md: "text-xl font-bold text-[#e94560] mb-4",
    lg: "text-3xl font-bold text-[#e94560] mb-4",
  };
  const el = document.createElement("div");
  el.className = sizes[size];
  el.textContent = `$${price.toFixed(2)}`;
  return el;
}
