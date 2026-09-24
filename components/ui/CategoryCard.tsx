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
    <Link href="/products" className="group rounded-2xl border border-[#176db0]/15 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#176db0]/35 hover:shadow-xl hover:shadow-[#176db0]/10">
      <div className="flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#eaf4fb] text-[#176db0]"><Icon className="h-6 w-6" /></div>
        <ArrowUpRight className="h-5 w-5 text-[#176db0]/50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#176db0]" />
      </div>
      <h2 className="mt-8 text-xl font-bold tracking-tight text-[#12314a]">{name}</h2>
      <p className="mt-2 leading-6 text-slate-600">{description}</p>
      <span className="mt-5 inline-block text-sm font-bold text-[#176db0]">Explore products</span>
    </Link>
  );
}
