import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ui/ContactForm";
import PageIntro from "@/components/ui/PageIntro";

const contactDetails = [{ label: "Email us", value: "hello@heavenproducts.lk", icon: Mail }, { label: "Call us", value: "+94 11 000 0000", icon: Phone }, { label: "Based in", value: "Sri Lanka", icon: MapPin }];

export default function ContactPage() {
  return <main><PageIntro eyebrow="Contact Heaven" title={<>A spice question? <span className="text-[#e2b96f]">We’re all ears.</span></>} description="Ask us about our spices, blends or where to find your next kitchen favourite." /><section className="bg-[#faf7f1] py-16 sm:py-20"><div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8"><div><h2 className="font-serif text-3xl font-normal tracking-tight text-[#29251f]">Let’s talk good food.</h2><div className="mt-8 space-y-5">{contactDetails.map(({ label, value, icon: Icon }) => <div key={label} className="flex items-center gap-4"><div className="grid h-10 w-10 place-items-center rounded-full bg-[#eee7dc] text-[#a94e32]"><Icon className="h-5 w-5" /></div><div><p className="text-xs font-bold uppercase tracking-wider text-[#a94e32]">{label}</p><p className="mt-1 text-sm text-[#766f65]">{value}</p></div></div>)}</div></div><ContactForm /></div></section></main>;
}
