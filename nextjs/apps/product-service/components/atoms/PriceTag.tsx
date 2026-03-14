import React from "react";

interface PriceTagProps {
  price: number;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "text-sm",
  md: "text-lg",
  lg: "text-2xl",
};

export default function PriceTag({ price, size = "md" }: PriceTagProps) {
  return (
    <span className={`${sizeClasses[size]} font-bold text-[#e94560]`}>
      ${price.toFixed(2)}
    </span>
  );
}
