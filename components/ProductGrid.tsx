import { products } from "@/data/products";
import ProductCard from "./ProductCard";
export default function ProductGrid() {
  return (
    <div
      id="products"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
