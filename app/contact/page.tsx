import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ui/ContactForm";
import PageIntro from "@/components/ui/PageIntro";

const contactDetails = [{ label: "Email us", value: "hello@heavenproducts.lk", icon: Mail }, { label: "Call us", value: "+94 11 000 0000", icon: Phone }, { label: "Find us", value: "Sri Lanka", icon: MapPin }];

export default function ContactPage() {
  return <main><PageIntro eyebrow="Contact" title={<>We’d love to <span className="text-[#8fd0f6]">hear from you.</span></>} description="Questions about a product or want to know more about Heaven? Send us a message." /><section className="bg-[#f4f9fc] py-16 sm:py-20"><div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8"><div><h2 className="text-3xl font-bold tracking-[-0.04em] text-[#12314a]">Let’s start a conversation.</h2><div className="mt-8 space-y-5">{contactDetails.map(({ label, value, icon: Icon }) => <div key={label} className="flex items-center gap-4"><div className="grid h-10 w-10 place-items-center rounded-full bg-[#eaf4fb] text-[#176db0]"><Icon className="h-5 w-5" /></div><div><p className="text-xs font-bold uppercase tracking-wider text-[#176db0]">{label}</p><p className="mt-1 text-slate-600">{value}</p></div></div>)}</div></div><ContactForm /></div></section></main>;
}
