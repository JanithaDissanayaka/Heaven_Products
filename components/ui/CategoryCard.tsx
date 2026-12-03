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
    <Link href="/products" className="group border border-[#dce5ed] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#2878b9]/40 hover:shadow-xl hover:shadow-[#123b60]/10">
      <div className="flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#edf5fb] text-[#2878b9]"><Icon className="h-6 w-6" /></div>
        <ArrowUpRight className="h-5 w-5 text-[#2878b9]/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2878b9]" />
      </div>
      <h2 className="mt-8 font-serif text-2xl font-normal tracking-tight text-[#17191c]">{name}</h2>
      <p className="mt-2 text-sm leading-6 text-[#626b74]">{description}</p>
      <span className="mt-5 inline-block text-xs font-bold text-[#2878b9]">Explore spices</span>
    </Link>
  );
}
