import ProductCard from "@/components/ui/ProductCard";
import PageIntro from "@/components/ui/PageIntro";

const products = [
  { name: "Ceylon Cinnamon", category: "Sweet & warming", price: 15, image: "/hero.jpeg", hoverImage: "/hero.jpeg" },
  { name: "Black Pepper", category: "Whole spice", price: 12, image: "/hero.jpeg", hoverImage: "/hero.jpeg" },
  { name: "Turmeric", category: "Golden & earthy", price: 10, image: "/hero.jpeg", hoverImage: "/hero.jpeg" },
];

export default function ProductsPage() {
  return <main><PageIntro eyebrow="The spice cupboard" title={<>Spices for the <span className="text-[#a9d7f7]">way you cook.</span></>} description="Browse a growing selection of island favourites and everyday spices for home cooks." /><section className="bg-white py-14 sm:py-18"><div className="mx-auto max-w-7xl px-6 lg:px-8"><div className="mb-8 border border-[#dce5ed] bg-[#edf5fb] p-5 sm:flex sm:items-center sm:justify-between"><div><p className="font-serif text-xl font-normal text-[#17191c]">Good things begin with a pinch.</p><p className="mt-1 text-sm leading-6 text-[#626b74]">Explore our current favourites. More spice cupboard staples are on the way.</p></div><span className="mt-3 inline-block bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#2878b9] sm:mt-0">Ceylon inspired</span></div><div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.name} {...product} />)}</div></div></section></main>;
}
