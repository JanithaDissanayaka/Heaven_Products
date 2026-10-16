import type { ReactNode } from "react";

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
}

export default function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden bg-[#342e25] pb-16 pt-36 text-white sm:pb-20 sm:pt-40">
      <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#e2b96f]/25" />
      <div className="absolute right-12 top-10 h-44 w-44 rounded-full bg-[#647047]/45 blur-3xl" />
      <div className="relative mx-auto max-w-screen-2xl px-6 lg:px-14">
        <p className="text-[10px] font-bold uppercase tracking-[0.21em] text-[#e2b96f]">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl font-serif text-5xl font-normal leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">{description}</p>
      </div>
    </section>
  );
}
