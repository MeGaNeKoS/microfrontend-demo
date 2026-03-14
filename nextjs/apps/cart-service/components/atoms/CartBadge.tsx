import React from "react";

interface CartBadgeProps {
  count: number;
}

export default function CartBadge({ count }: CartBadgeProps) {
  if (count <= 0) return null;
  return (
    <span className="absolute -top-1 -right-1 bg-[#e94560] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
      {count > 99 ? "99+" : count}
    </span>
  );
}
