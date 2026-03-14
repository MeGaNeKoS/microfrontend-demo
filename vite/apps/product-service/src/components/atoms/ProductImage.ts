interface ProductImageProps {
  emoji: string;
  size?: "sm" | "md" | "lg";
}

export function createProductImage({ emoji, size = "md" }: ProductImageProps): HTMLElement {
  const sizes = {
    sm: "text-3xl",
    md: "text-5xl mb-3",
    lg: "text-[96px] text-center mb-4",
  };
  const el = document.createElement("div");
  el.className = sizes[size];
  el.textContent = emoji;
  return el;
}
