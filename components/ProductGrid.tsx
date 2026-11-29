"use client";

import { useMemo, useState } from "react";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

const categories = ["All", "Clothing", "Footwear", "Accessories"] as const;
type Category = (typeof categories)[number];

export default function ProductGrid() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<Category>("All");

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;
      const matchesSearch =
        normalizedQuery === "" ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="w-full md:max-w-sm">
          <label
            htmlFor="product-search"
            className="mb-2 block text-sm font-semibold"
          >
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search by name or description"
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div>
          <span className="mb-2 block text-sm font-semibold">Category</span>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by category"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full border px-4 py-2 text-sm transition focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 ${
                  selectedCategory === category
                    ? "border-black bg-black text-white"
                    : "border-gray-300 bg-white hover:border-gray-500"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div
          id="products"
          data-testid="product-grid"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p
          role="status"
          className="rounded-lg border border-gray-200 bg-gray-50 px-6 py-10 text-center text-gray-600"
        >
          No products found. Try another search or category.
        </p>
      )}
    </div>
  );
}
