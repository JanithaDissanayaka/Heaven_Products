import { Apple, CookingPot, PackageCheck } from "lucide-react";
import CategoryCard from "@/components/ui/CategoryCard";
import PageIntro from "@/components/ui/PageIntro";

const categories = [
  { name: "Spices", description: "Aromatic essentials for flavourful everyday cooking.", icon: CookingPot },
  { name: "Natural foods", description: "Wholesome staples made for a better pantry.", icon: Apple },
  { name: "Household essentials", description: "Dependable products selected for daily life.", icon: PackageCheck },
];

export default function CategoriesPage() {
  return <main><PageIntro eyebrow="Browse by category" title={<>Find goodness for <span className="text-[#8fd0f6]">everyday life.</span></>} description="Explore our thoughtfully organised collection and find the products that belong in your home." /><section className="bg-[#f4f9fc] py-16 sm:py-20"><div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">{categories.map((category) => <CategoryCard key={category.name} {...category} />)}</div></section></main>;
}
