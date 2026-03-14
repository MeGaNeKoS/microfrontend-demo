interface AvatarProps {
  initial: string;
  size?: "sm" | "md" | "lg";
}

export function createAvatar({ initial, size = "md" }: AvatarProps): HTMLElement {
  const sizes = {
    sm: "w-8 h-8 text-sm",
    md: "w-[34px] h-[34px] text-base",
    lg: "w-11 h-11 text-lg",
  };
  const el = document.createElement("div");
  el.className = `${sizes[size]} rounded-full bg-[#e94560] text-white flex items-center justify-center font-bold shrink-0`;
  el.textContent = initial;
  return el;
}
