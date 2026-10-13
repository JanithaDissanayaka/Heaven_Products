import ProductCard from "@/components/ui/ProductCard";
import PageIntro from "@/components/ui/PageIntro";

const products = [
  { name: "Ceylon Cinnamon", category: "Sweet & warming", price: 15, image: "/hero.jpeg", hoverImage: "/hero.jpeg" },
  { name: "Black Pepper", category: "Whole spice", price: 12, image: "/hero.jpeg", hoverImage: "/hero.jpeg" },
  { name: "Turmeric", category: "Golden & earthy", price: 10, image: "/hero.jpeg", hoverImage: "/hero.jpeg" },
];

export default function ProductsPage() {
  return <main><PageIntro eyebrow="The spice cupboard" title={<>Spices for the <span className="text-[#e6bb78]">way you cook.</span></>} description="Browse a growing selection of island favourites and everyday spices for home cooks." /><section className="bg-[#faf6ee] py-14 sm:py-18"><div className="mx-auto max-w-7xl px-6 lg:px-8"><div className="mb-8 rounded-2xl border border-[#e1d2bd] bg-[#f2e9d9] p-5 sm:flex sm:items-center sm:justify-between"><div><p className="font-serif text-xl font-semibold text-[#38251b]">Good things begin with a pinch.</p><p className="mt-1 text-sm leading-6 text-[#705d4f]">Explore our current favourites. More spice cupboard staples are on the way.</p></div><span className="mt-3 inline-block rounded-full bg-[#fffaf1] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#a5472c] sm:mt-0">Ceylon inspired</span></div><div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.name} {...product} />)}</div></div></section></main>;
}
