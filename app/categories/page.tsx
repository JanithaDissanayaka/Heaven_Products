import { CookingPot, Flame, Leaf } from "lucide-react";
import CategoryCard from "@/components/ui/CategoryCard";
import PageIntro from "@/components/ui/PageIntro";

const categories = [
  { name: "Whole spices", description: "Peppercorns, seeds and pods, ready to toast, grind or use as they are.", icon: Leaf },
  { name: "Ground spices", description: "Colourful, aromatic powders to season favourite dishes with ease.", icon: Flame },
  { name: "Curry favourites", description: "Explore the warm, layered flavours at the heart of island cooking.", icon: CookingPot },
];

export default function CategoriesPage() {
  return (
    <main className="parchment-page">
      <PageIntro
        eyebrow="Browse the spice shelf"
        title={<>A flavour for <span>every dish.</span></>}
        description="Start with the form you love: whole spices, everyday powders or warming curry favourites."
      />
      <section className="content-section">
        <div className="content-inner category-grid">
          {categories.map((category) => <CategoryCard key={category.name} {...category} />)}
        </div>
      </section>
    </main>
  );
}
