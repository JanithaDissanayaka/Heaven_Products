import HeroBanner from "@/components/ui/HeroBanner";
import ProductCard from "@/components/ui/ProductCard";

const products = [
  {
    name: "Ceylon Cinnamon",
    category: "Spices",
    price: 15,
    image: "/products/cinnamon-1.jpg",
    hoverImage: "/products/cinnamon-2.jpg",
  },
  {
    name: "Black Pepper",
    category: "Spices",
    price: 12,
    image: "/products/pepper-1.jpg",
    hoverImage: "/products/pepper-2.jpg",
  },
  {
    name: "Turmeric",
    category: "Spices",
    price: 10,
    image: "/products/turmeric-1.jpg",
    hoverImage: "/products/turmeric-2.jpg",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8FAFC]">

      {/* Hero */}
      <HeroBanner />

      {/* Products Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Section Header */}
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#106AB8]">
                Our Collection
              </span>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Our Products
              </h2>

              <p className="mt-3 max-w-xl text-gray-600">
                Discover our carefully selected collection of premium
                products, sourced with quality and care.
              </p>
            </div>

            <a
              href="/products"
              className="font-semibold text-[#106AB8] transition-colors hover:text-[#075A9F]"
            >
              View All Products →
            </a>
          </div>

          {/* Product Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.name}
                {...product}
              />
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}