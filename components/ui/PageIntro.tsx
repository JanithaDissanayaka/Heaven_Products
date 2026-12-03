import type { ReactNode } from "react";

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
}

export default function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden bg-[#123b60] pb-16 pt-16 text-white sm:pb-20 sm:pt-20">
      <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#a9d7f7]/30" />
      <div className="absolute right-12 top-10 h-44 w-44 rounded-full bg-[#2878b9]/45 blur-3xl" />
      <div className="relative mx-auto max-w-screen-2xl px-6 lg:px-14">
        <p className="text-[10px] font-bold uppercase tracking-[0.21em] text-[#b7ddf8]">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-serif text-5xl font-normal leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">{description}</p>
      </div>
    </section>
  );
}
