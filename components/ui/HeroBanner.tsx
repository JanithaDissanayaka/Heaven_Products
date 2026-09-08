import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Leaf,
  ShieldCheck,
  Truck,
} from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC]">
  {/* Decorative blue shapes */}
  <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#106AB8]/10" />
  <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#106AB8]/10" />

  <div className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-16 lg:px-12 lg:py-24">

    {/* LEFT CONTENT */}
    <div className="max-w-xl">
      <span className="mb-5 inline-flex items-center rounded-full bg-[#106AB8]/10 px-4 py-2 text-sm font-semibold text-[#106AB8]">
        Pure • Natural • Trusted
      </span>

      <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
        Natural Goodness
        <span className="block text-[#106AB8]">
          From Our Home to Yours
        </span>
      </h1>

      <p className="mt-6 max-w-lg text-lg leading-8 text-gray-600">
        Discover carefully selected natural products made to bring
        quality, freshness, and goodness to every meal.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <button
          className="rounded-full bg-[#106AB8] px-7 py-3.5
                     font-semibold text-white shadow-lg
                     shadow-[#106AB8]/20 transition
                     hover:bg-[#075A9F]"
        >
          Explore Products
        </button>

        <button
          className="rounded-full border-2 border-[#106AB8]
                     px-7 py-3.5 font-semibold text-[#106AB8]
                     transition hover:bg-[#106AB8]/5"
        >
          Learn More
        </button>
      </div>
    </div>

    {/* RIGHT IMAGE */}
    <div className="relative hidden lg:block">
      {/* Blue circular background */}
      <div className="absolute inset-0 scale-90 rounded-full bg-[#EAF5FC]" />

      <div className="relative z-10 h-[500px] w-[500px] overflow-hidden rounded-full border-[10px] border-white shadow-2xl">
        <Image
          src="/hero.jpeg"
          alt="Heaven Products"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Floating badge */}
      <div className="absolute -bottom-5 -left-8 z-20 rounded-2xl bg-white px-6 py-4 shadow-xl">
        <p className="text-sm font-medium text-gray-500">
          Quality You Can Trust
        </p>
        <p className="mt-1 font-bold text-[#106AB8]">
          100% Natural Goodness
        </p>
      </div>
    </div>

  </div>
</section>
  );
}