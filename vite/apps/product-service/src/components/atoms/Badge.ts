interface BadgeProps {
  text: string;
  size?: "sm" | "md";
}

export function createBadge({ text, size = "sm" }: BadgeProps): HTMLElement {
  const sizes = {
    sm: "inline-block bg-gray-100 text-gray-500 py-0.5 px-2.5 rounded-full text-xs mb-2 uppercase",
    md: "inline-block bg-gray-100 text-gray-500 py-1 px-3.5 rounded-full text-sm mb-4 uppercase",
  };
  const el = document.createElement("span");
  el.className = sizes[size];
  el.textContent = text;
  return el;
}
