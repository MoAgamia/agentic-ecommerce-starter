export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: "Clothing" | "Footwear" | "Accessories";
}
export const products: Product[] = [
  {
    id: "1",
    name: "Classic Tee",
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    description: "A timeless classic tee made from organic cotton.",
    category: "Clothing",
  },
  {
    id: "2",
    name: "Denim Jacket",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=800&q=80",
    description: "Rugged denim jacket with a modern fit.",
    category: "Clothing",
  },
  {
    id: "3",
    name: "Canvas Sneakers",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    description: "Lightweight canvas sneakers for everyday wear.",
    category: "Footwear",
  },
  {
    id: "4",
    name: "Leather Belt",
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    description: "Full-grain leather belt with brass buckle.",
    category: "Accessories",
  },
  {
    id: "5",
    name: "Wool Beanie",
    price: 24.99,
    image:
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&w=800&q=80",
    description: "Soft merino wool beanie for cold days.",
    category: "Accessories",
  },
  {
    id: "6",
    name: "Cotton Socks (3-pack)",
    price: 14.99,
    image:
      "https://images.unsplash.com/photo-1582966772680-860e372bb558?auto=format&fit=crop&w=800&q=80",
    description: "Breathable cotton socks in a convenient 3-pack.",
    category: "Clothing",
  },
];
