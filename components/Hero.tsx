export default function Hero() {
  return (
    <section className="bg-gray-100 rounded-lg p-12 text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to ShopStarter</h1>
      <p className="text-lg text-gray-600 mb-6 max-w-xl mx-auto">
        Discover curated essentials, tested for quality and built for everyday
        wear. This starter is optimised for agentic AI workflows.
      </p>
      <a
        href="#products"
        className="inline-block bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition"
      >
        Shop Now
      </a>
    </section>
  );
}
