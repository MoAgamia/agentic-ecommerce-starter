"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
export default function Header() {
  const { totalItems } = useCart();
  return (
    <header className="border-b sticky top-0 bg-white z-10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          ShopStarter
        </Link>
        <nav className="flex gap-6 items-center">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/cart" className="relative hover:underline">
            Cart
            <span
              data-testid="cart-count"
              className="absolute -top-2 -right-5 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
            >
              {totalItems}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
