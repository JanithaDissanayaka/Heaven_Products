import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

interface CategoryCardProps {
  name: string;
  description: string;
  icon: LucideIcon;
}

export default function CategoryCard({ name, description, icon: Icon }: CategoryCardProps) {
  return (
    <Link href="/products" className="category-card">
      <div className="category-card-icon"><Icon size={23} /></div>
      <h2>{name}</h2>
      <p>{description}</p>
      <span className="category-card-cta">Explore spices <ArrowUpRight size={15} /></span>
    </Link>
  );
}
