import HeroBanner from "@/components/ui/HeroBanner";
import ProductCard from "@/components/ui/ProductCard";

const products = [
  {
    name: "Ceylon Cinnamon",
    category: "Spices",
    price: 15,
    image: "/hero.jpeg",
    hoverImage: "/hero.jpeg",
  },
  {
    name: "Black Pepper",
    category: "Spices",
    price: 12,
    image: "/hero.jpeg",
    hoverImage: "/hero.jpeg",
  },
  {
    name: "Turmeric",
    category: "Spices",
    price: 10,
    image: "/hero.jpeg",
    hoverImage: "/hero.jpeg",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f9fc]">

      {/* Hero */}
      <HeroBanner />

      {/* Products Section */}
      <section className="relative overflow-hidden bg-[#f4f9fc] py-16 sm:py-20">
        <div className="absolute -right-28 top-8 h-72 w-72 rounded-full bg-[#bce1f5]/35 blur-3xl" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Section Header */}
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#176db0]">
                Heaven collection
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-[#12314a] sm:text-4xl">
                Everyday goodness,
                <span className="block text-[#176db0]">chosen with care.</span>
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-slate-600">
                A considered collection of quality essentials for the meals
                and moments you share every day.
              </p>
            </div>

            <a
              href="/products"
              className="relative z-10 inline-flex items-center rounded-full border border-[#176db0]/25 bg-white/75 px-4 py-2 text-sm font-semibold text-[#176db0] shadow-sm transition-colors hover:border-[#176db0] hover:bg-[#176db0] hover:text-white"
            >
              View all products →
            </a>
          </div>

          {/* Product Cards */}
          <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
