interface ButtonProps {
  text: string;
  variant?: "primary" | "outline" | "ghost" | "pill" | "danger-outline";
  type?: "button" | "submit";
  onClick?: () => void;
  signal?: AbortSignal;
}

const variants: Record<string, string> = {
  primary: "w-full py-3 bg-[#e94560] text-white border-none rounded-md text-base font-semibold cursor-pointer transition-colors duration-200 hover:bg-[#d63d56]",
  outline: "py-1.5 px-3.5 bg-transparent text-gray-400 border border-gray-500 rounded-md text-xs cursor-pointer transition-colors duration-200 hover:bg-[#e94560] hover:text-white hover:border-[#e94560]",
  ghost: "py-2 px-4.5 bg-[#e94560] text-white border-none rounded-md text-sm font-semibold cursor-pointer transition-colors duration-200 hover:bg-[#d63d56]",
  pill: "py-1.5 px-4 border border-[#e94560] bg-[#fef1f3] text-[#e94560] rounded-full cursor-pointer text-sm font-semibold transition-colors duration-200 hover:bg-[#fde3e7]",
  "danger-outline": "py-1.5 px-3.5 bg-transparent text-gray-400 border border-gray-500 rounded-md text-xs cursor-pointer transition-colors duration-200 hover:bg-[#e94560] hover:text-white hover:border-[#e94560]",
};

export function createButton({ text, variant = "primary", type = "button", onClick, signal }: ButtonProps): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.type = type;
  btn.className = variants[variant];
  btn.textContent = text;
  if (onClick) {
    btn.addEventListener("click", onClick, signal ? { signal } : undefined);
  }
  return btn;
}
