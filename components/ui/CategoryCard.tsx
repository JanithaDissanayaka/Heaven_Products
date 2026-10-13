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
    <Link href="/products" className="group rounded-2xl border border-[#dfd1bd] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#a5472c]/40 hover:shadow-xl hover:shadow-[#73351f]/10">
      <div className="flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#f2e9d9] text-[#a5472c]"><Icon className="h-6 w-6" /></div>
        <ArrowUpRight className="h-5 w-5 text-[#a5472c]/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a5472c]" />
      </div>
      <h2 className="mt-8 font-serif text-xl font-semibold tracking-tight text-[#38251b]">{name}</h2>
      <p className="mt-2 leading-6 text-[#705d4f]">{description}</p>
      <span className="mt-5 inline-block text-sm font-bold text-[#a5472c]">Explore spices</span>
    </Link>
  );
}
