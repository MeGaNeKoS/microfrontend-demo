import React from "react";

interface StarRatingProps {
  rating: number;
  size?: "sm" | "lg";
}

export default function StarRating({ rating, size = "sm" }: StarRatingProps) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} className={rating >= i ? "text-yellow-400" : "text-gray-300"}>
        {rating >= i ? "★" : "☆"}
      </span>
    );
  }
  const textSize = size === "lg" ? "text-lg" : "text-sm";
  const subSize = size === "lg" ? "text-sm" : "text-xs";
  return (
    <span className={`inline-flex items-center gap-0.5 ${textSize}`}>
      {stars}
      <span className={`${subSize} text-gray-500 ml-1`}>{rating.toFixed(1)}</span>
    </span>
  );
}
