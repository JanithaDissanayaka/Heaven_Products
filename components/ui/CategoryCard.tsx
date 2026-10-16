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
    <Link href="/products" className="group border border-[#e3dacb] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#a94e32]/40 hover:shadow-xl hover:shadow-[#342e25]/10">
      <div className="flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#eee7dc] text-[#a94e32]"><Icon className="h-6 w-6" /></div>
        <ArrowUpRight className="h-5 w-5 text-[#a94e32]/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a94e32]" />
      </div>
      <h2 className="mt-8 font-serif text-2xl font-normal tracking-tight text-[#29251f]">{name}</h2>
      <p className="mt-2 text-sm leading-6 text-[#766f65]">{description}</p>
      <span className="mt-5 inline-block text-xs font-bold text-[#a94e32]">Explore spices</span>
    </Link>
  );
}
