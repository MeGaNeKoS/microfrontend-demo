import React, { useState, useEffect } from "react";
import type { Product } from "@microshop/shared";
import { EventBus, getUser } from "@microshop/shared";
import PriceTag from "../atoms/PriceTag";
import Button from "../atoms/Button";
import StarRating from "../atoms/StarRating";

const WISHLIST_KEY = "__mfe_wishlist__" as const;

interface WishlistWindow { [WISHLIST_KEY]?: number[] }

function getWishlist(): number[] {
  if (typeof window === "undefined") return [];
  return (window as unknown as WishlistWindow)[WISHLIST_KEY] ?? [];
}

function setWishlist(ids: number[]): void {
  if (typeof window === "undefined") return;
  (window as unknown as WishlistWindow)[WISHLIST_KEY] = ids;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const list = getWishlist();
    setWishlisted(list.includes(product.id));
  }, [product.id]);

  const handleAddToCart = () => {
    if (!product.inStock) return;
    if (onAddToCart) {
      onAddToCart(product);
    } else {
      EventBus.emit("cart:add", { product });
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const user = getUser();
    if (!user) {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 2000);
      return;
    }
    const list = getWishlist();
    if (list.includes(product.id)) {
      setWishlist(list.filter((id) => id !== product.id));
      setWishlisted(false);
    } else {
      setWishlist([...list, product.id]);
      setWishlisted(true);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
      <div
        onClick={() => EventBus.emit("navigate", { path: `/products/${product.id}` })}
        className="cursor-pointer no-underline text-inherit"
      >
        <div className="h-40 bg-gray-50 flex items-center justify-center text-6xl relative">
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
              <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded">
                Out of Stock
              </span>
            </div>
          )}
          {product.image}
          <div className="absolute top-2 right-2 z-20">
            <button
              onClick={handleWishlist}
              className="relative bg-white/80 hover:bg-white rounded-full w-8 h-8 flex items-center justify-center cursor-pointer border-none shadow-sm transition-colors text-lg"
              title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              {wishlisted ? (
                <span className="text-red-500">&#9829;</span>
              ) : (
                <span className="text-gray-400">&#9825;</span>
              )}
              {showTooltip && (
                <span className="absolute -bottom-8 right-0 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-30">
                  Sign in to save
                </span>
              )}
            </button>
          </div>
        </div>
        <div className="p-4 pb-0">
          <div className="text-xs text-gray-400 uppercase tracking-wider mb-1">
            {product.category}
          </div>
          <h3 className="text-base font-semibold text-gray-900 mb-1">
            {product.name}
          </h3>
          <div className="mb-1">
            <StarRating rating={product.rating} />
          </div>
          {product.inStock ? (
            <span className="text-xs text-green-600 font-medium">In Stock</span>
          ) : (
            <span className="text-xs text-red-600 font-medium">Out of Stock</span>
          )}
          <p className="text-sm text-gray-500 mb-3 line-clamp-2">
            {product.description}
          </p>
        </div>
      </div>
      <div className="p-4 pt-0 mt-auto">
        <div className="flex items-center justify-between">
          <PriceTag price={product.price} size="sm" />
          <Button
            variant="primary"
            onClick={handleAddToCart}
            className="!py-1.5 !px-3 !text-sm"
            disabled={!product.inStock}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
