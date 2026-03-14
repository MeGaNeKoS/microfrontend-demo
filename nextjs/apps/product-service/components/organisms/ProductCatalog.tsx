import React, { useState, useEffect } from "react";
import type { Product } from "@microshop/shared";
import { EventBus } from "@microshop/shared";
import ProductCard from "../molecules/ProductCard";
import Badge from "../atoms/Badge";

interface ProductCatalogProps {
  initialProducts?: Product[];
}

export default function ProductCatalog({
  initialProducts,
}: ProductCatalogProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts || []);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(!initialProducts);

  useEffect(() => {
    if (!initialProducts) {
      fetch("http://127.0.0.1:3002/api/products")
        .then((r) => r.json())
        .then((data) => {
          setProducts(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [initialProducts]);

  useEffect(() => {
    const cats = ["All", ...new Set(products.map((p) => p.category))];
    setCategories(cats);
  }, [products]);

  const filtered = products.filter((p) => {
    const matchesCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: Product) => {
    EventBus.emit("cart:add", { product });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-gray-400 text-lg">Loading products...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Products</h2>
      </div>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#e94560]"
        />
      </div>
      <div className="flex gap-2 mb-6 flex-wrap">
        {categories.map((cat) => (
          <Badge
            key={cat}
            active={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </Badge>
        ))}
      </div>
      <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
        {filtered.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>
    </div>
  );
}
