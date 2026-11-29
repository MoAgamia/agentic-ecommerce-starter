import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Hero />
      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Featured Products</h2>
        <ProductGrid />
      </section>
    </div>
  );
}
