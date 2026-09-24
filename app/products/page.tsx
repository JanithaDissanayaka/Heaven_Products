import PageIntro from "@/components/ui/PageIntro";
import ProductCard from "@/components/ui/ProductCard";

const products = [
  { name: "Ceylon Cinnamon", category: "Spices", price: 15, image: "/hero.jpeg", hoverImage: "/hero.jpeg" },
  { name: "Black Pepper", category: "Spices", price: 12, image: "/hero.jpeg", hoverImage: "/hero.jpeg" },
  { name: "Turmeric", category: "Spices", price: 10, image: "/hero.jpeg", hoverImage: "/hero.jpeg" },
];

export default function ProductsPage() {
  return <main><PageIntro eyebrow="Our products" title={<>Everyday quality, <span className="text-[#8fd0f6]">selected with care.</span></>} description="Discover pantry essentials selected to make every meal a little better." /><section className="bg-[#f4f9fc] py-16 sm:py-20"><div className="mx-auto max-w-7xl px-6 lg:px-8"><div className="mb-8 flex flex-wrap gap-2">{["All products", "Spices", "New arrivals"].map((filter, index) => <button type="button" key={filter} className={`rounded-full px-4 py-2 text-sm font-semibold ${index === 0 ? "bg-[#176db0] text-white" : "border border-[#176db0]/20 bg-white text-[#176db0]"}`}>{filter}</button>)}</div><div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.name} {...product} />)}</div></div></section></main>;
}
