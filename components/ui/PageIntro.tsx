import type { ReactNode } from "react";

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
}

export default function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden bg-[#38251b] py-16 text-white sm:py-20">
      <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#e6bb78]/25" />
      <div className="absolute right-12 top-10 h-44 w-44 rounded-full bg-[#a5472c]/45 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e6bb78]">{eyebrow}</p>
        <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-[-0.05em] sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">{description}</p>
      </div>
    </section>
  );
}
