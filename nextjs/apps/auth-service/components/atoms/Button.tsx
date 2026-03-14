import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "pill" | "ghost" | "danger";
  className?: string;
  disabled?: boolean;
}

const variantClasses: Record<string, string> = {
  primary:
    "w-full py-3 px-4 bg-[#e94560] text-white font-semibold rounded-lg hover:bg-[#d63851] transition-colors",
  pill: "py-1.5 px-4 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors",
  ghost:
    "py-2 px-3 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors text-sm",
  danger:
    "py-2 px-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm",
};

export default function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${variantClasses[variant] || variantClasses.primary} ${
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      } ${className}`}
    >
      {children}
    </button>
  );
}
