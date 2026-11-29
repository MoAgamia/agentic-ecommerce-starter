"use client";
import Image from "next/image";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
      <div className="relative h-64 bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3 flex-1">
          {product.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="font-bold">${product.price.toFixed(2)}</span>
          <button
            data-testid="add-to-cart-btn"
            onClick={() => addItem(product)}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
