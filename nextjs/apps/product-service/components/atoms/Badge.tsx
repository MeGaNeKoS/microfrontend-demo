import React from "react";

interface BadgeProps {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export default function Badge({ children, active, onClick }: BadgeProps) {
  return (
    <button
      onClick={onClick}
      className={`py-1 px-3 rounded-full text-sm border cursor-pointer transition-colors ${
        active
          ? "bg-[#e94560] text-white border-[#e94560]"
          : "bg-white text-gray-600 border-gray-300 hover:border-[#e94560] hover:text-[#e94560]"
      }`}
    >
      {children}
    </button>
  );
}
