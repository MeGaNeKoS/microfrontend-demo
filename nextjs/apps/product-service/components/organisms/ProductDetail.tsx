import React, { useState, useEffect } from "react";
import type { Product } from "@microshop/shared";
import { EventBus } from "@microshop/shared";
import PriceTag from "../atoms/PriceTag";
import Button from "../atoms/Button";
import StarRating from "../atoms/StarRating";

interface ProductDetailProps {
  productId?: number;
  initialProduct?: Product;
  allProducts?: Product[];
}

export default function ProductDetail({
  productId,
  initialProduct,
  allProducts,
}: ProductDetailProps) {
  const [product, setProduct] = useState<Product | null>(
    initialProduct || null
  );
  const [products, setProducts] = useState<Product[]>(allProducts || []);
  const [loading, setLoading] = useState(!initialProduct);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!initialProduct && productId) {
      fetch(`http://127.0.0.1:3002/api/products/${productId}`)
        .then((r) => r.json())
        .then((data) => {
          setProduct(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [productId, initialProduct]);

  useEffect(() => {
    if (!allProducts || allProducts.length === 0) {
      fetch("http://127.0.0.1:3002/api/products")
        .then((r) => r.json())
        .then((data) => setProducts(data))
        .catch(() => {});
    }
  }, [allProducts]);

  const handleAddToCart = () => {
    if (!product || !product.inStock) return;
    for (let i = 0; i < quantity; i++) {
      EventBus.emit("cart:add", { product });
    }
  };

  const handleBuyNow = () => {
    if (!product || !product.inStock) return;
    for (let i = 0; i < quantity; i++) {
      EventBus.emit("cart:add", { product });
    }
    EventBus.emit("navigate", { path: "/cart" });
  };

  const handleBack = () => {
    EventBus.emit("navigate", { path: "/products" });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-gray-400 text-lg">Loading product...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Product Not Found
        </h2>
        <p className="text-gray-500 mb-4">
          The product you are looking for does not exist.
        </p>
        <Button variant="secondary" onClick={handleBack}>
          Back to Products
        </Button>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div>
      <button
        onClick={handleBack}
        className="flex items-center gap-1 text-gray-500 hover:text-gray-900 mb-6 cursor-pointer bg-transparent border-none text-sm"
      >
        &larr; Back to Products
      </button>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="h-80 bg-gray-50 flex items-center justify-center text-[120px] relative">
            {!product.inStock && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
                <span className="bg-red-600 text-white text-sm font-bold px-4 py-2 rounded">
                  Out of Stock
                </span>
              </div>
            )}
            {product.image}
          </div>
          <div className="p-8 flex flex-col">
            <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">
              {product.category}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {product.name}
            </h1>
            <div className="mb-2">
              <StarRating rating={product.rating} size="lg" />
            </div>
            <div className="mb-4">
              {product.inStock ? (
                <span className="text-sm text-green-600 font-medium">In Stock</span>
              ) : (
                <span className="text-sm text-red-600 font-medium">Out of Stock</span>
              )}
            </div>
            <p className="text-gray-600 mb-6 flex-1">{product.description}</p>
            <div className="mb-6">
              <PriceTag price={product.price} size="lg" />
            </div>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer bg-transparent border-none"
                  disabled={!product.inStock}
                >
                  -
                </button>
                <span className="px-4 py-2 text-sm font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-gray-600 hover:bg-gray-100 cursor-pointer bg-transparent border-none"
                  disabled={!product.inStock}
                >
                  +
                </button>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="primary"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1"
              >
                Add to Cart
              </Button>
              <button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className={`flex-1 py-2.5 px-4 font-semibold rounded-lg transition-colors border-2 border-[#e94560] ${
                  product.inStock
                    ? "bg-white text-[#e94560] hover:bg-[#e94560]/5 cursor-pointer"
                    : "bg-gray-100 text-gray-400 border-gray-300 cursor-not-allowed opacity-50"
                }`}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Related Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedProducts.map((rp) => (
              <button
                key={rp.id}
                onClick={() =>
                  EventBus.emit("navigate", { path: `/products/${rp.id}` })
                }
                className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center text-center cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-2">{rp.image}</div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  {rp.name}
                </h3>
                <span className="text-sm font-bold text-[#e94560]">
                  ${rp.price.toFixed(2)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
