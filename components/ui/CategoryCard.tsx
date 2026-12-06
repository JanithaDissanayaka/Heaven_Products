import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import VintageCardCorners from "@/components/ui/VintageCardCorners";

interface CategoryCardProps {
  name: string;
  description: string;
  icon: LucideIcon;
}

export default function CategoryCard({ name, description, icon: Icon }: CategoryCardProps) {
  return (
    <Link href="/products" className="category-card heritage-card heritage-card-interactive">
      <VintageCardCorners />
      <h2>{name}</h2>
      <div className="category-card-icon"><Icon size={38} /></div>
      <p>{description}</p>
      <span className="category-card-cta heritage-card-button">Explore spices <ArrowUpRight size={15} /></span>
    </Link>
  );
}
