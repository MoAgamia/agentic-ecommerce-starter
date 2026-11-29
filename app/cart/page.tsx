"use client";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
export default function CartPage() {
  const { items, totalPrice, removeItem } = useCart();
  if (items.length === 0)
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
        <p className="mb-4">Your cart is empty.</p>
        <Link href="/" className="text-blue-600 hover:underline">
          Continue shopping
        </Link>
      </div>
    );
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      <ul className="space-y-4">
        {items.map((item) => (
          <li
            key={item.id}
            data-testid="cart-item"
            className="flex items-center gap-4 border p-4 rounded"
          >
            <Image
              src={item.image}
              alt={item.name}
              width={80}
              height={80}
              className="rounded"
            />
            <div className="flex-1">
              <h2 className="font-semibold">{item.name}</h2>
              <p className="text-gray-600">
                ${item.price.toFixed(2)} × {item.quantity}
              </p>
            </div>
            <button
              onClick={() => removeItem(item.id)}
              className="text-red-500 hover:underline"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-6 text-xl font-bold">
        Total: ${totalPrice.toFixed(2)}
      </div>
    </div>
  );
}
