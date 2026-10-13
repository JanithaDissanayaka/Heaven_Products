import Link from "next/link";
import { ArrowRight, Flame, Leaf, Sparkles } from "lucide-react";
import HeroBanner from "@/components/ui/HeroBanner";
import ProductCard from "@/components/ui/ProductCard";

const products = [
  { name: "Ceylon Cinnamon", category: "Sweet & warming", price: 15, image: "/hero.jpeg", hoverImage: "/hero.jpeg" },
  { name: "Black Pepper", category: "Whole spice", price: 12, image: "/hero.jpeg", hoverImage: "/hero.jpeg" },
  { name: "Turmeric", category: "Golden & earthy", price: 10, image: "/hero.jpeg", hoverImage: "/hero.jpeg" },
];

const pillars = [
  { icon: Leaf, title: "Island grown flavour", text: "Discover the distinctive character of spices from Sri Lanka." },
  { icon: Flame, title: "Made for your kitchen", text: "Familiar favourites to bring colour, aroma and warmth to everyday meals." },
  { icon: Sparkles, title: "A pinch goes a long way", text: "Find the right spice for a quick weekday curry or a table full of guests." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf6ee]">
      <HeroBanner />

      <section className="bg-[#faf6ee] px-6 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5472c]">From our spice cupboard</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#38251b] sm:text-4xl">The flavours you reach for.</h2>
              <p className="mt-3 max-w-xl leading-7 text-[#705d4f]">A few kitchen favourites to start with. Find a new favourite, or restock a familiar one.</p>
            </div>
            <Link href="/products" className="inline-flex items-center gap-2 text-sm font-bold text-[#a5472c] hover:text-[#74321f]">Shop all spices <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.name} {...product} />)}</div>
        </div>
      </section>

      <section className="border-y border-[#e9decc] bg-[#f2e9d9] px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a5472c]">A taste of Sri Lanka</p><h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#38251b] sm:text-4xl">Let the aroma lead the way.</h2><p className="mt-4 leading-7 text-[#705d4f]">From the sweet warmth of cinnamon to the gentle heat of pepper, spices are the little details that make a dish your own.</p></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">{pillars.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border border-[#dccbb2] bg-[#faf6ee] p-6"><Icon className="h-6 w-6 text-[#a5472c]" /><h3 className="mt-5 font-serif text-xl font-semibold text-[#38251b]">{title}</h3><p className="mt-2 text-sm leading-6 text-[#705d4f]">{text}</p></div>)}</div>
          <Link href="/about" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#73351f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#542615]">Get to know Heaven <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </main>
  );
}
