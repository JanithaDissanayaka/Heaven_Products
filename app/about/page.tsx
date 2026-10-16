import { HeartHandshake, Leaf, Sparkles } from "lucide-react";
import PageIntro from "@/components/ui/PageIntro";

const values = [
  { title: "A love of flavour", description: "We believe spices can turn simple ingredients into something worth gathering around.", icon: Sparkles },
  { title: "Rooted in Sri Lanka", description: "Our collection celebrates the island's rich relationship with fragrant, colourful spices.", icon: Leaf },
  { title: "For sharing", description: "The best meals are the ones passed around the table, made your way and enjoyed together.", icon: HeartHandshake },
];

export default function AboutPage() {
  return <main><PageIntro eyebrow="Our story" title={<>A little warmth, <span className="text-[#e2b96f]">from our island.</span></>} description="Heaven Spices is here to make it easier to bring the character of Sri Lankan spices into your everyday cooking." /><section className="bg-[#faf7f1] py-16 sm:py-20"><div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a94e32]">The Heaven table</p><h2 className="mt-4 font-serif text-3xl font-normal tracking-tight text-[#29251f]">A good meal has a way of bringing us together.</h2></div><p className="text-base leading-8 text-[#766f65]">Every kitchen has its own rhythm: a pot simmering, a pinch added by instinct, a recipe shared across generations. We celebrate that everyday magic with spices that invite you to cook, taste and make each dish your own.</p></div><div className="mx-auto mt-14 grid max-w-7xl gap-5 px-6 sm:grid-cols-3 lg:px-8">{values.map(({ title, description, icon: Icon }) => <div key={title} className="border border-[#e3dacb] bg-white p-6"><Icon className="h-6 w-6 text-[#a94e32]" /><h3 className="mt-6 font-serif text-xl font-normal text-[#29251f]">{title}</h3><p className="mt-2 text-sm leading-6 text-[#766f65]">{description}</p></div>)}</div></section></main>;
}
