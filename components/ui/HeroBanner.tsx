"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useRef } from "react";

export default function HeroBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5;
    }
  }, []);

  return (
    <section className="relative isolate min-h-[650px] overflow-hidden bg-[#2b1a13]">
      <video ref={videoRef} className="absolute inset-0 z-0 h-full w-full object-cover object-center lg:object-[68%_center]" autoPlay muted loop playsInline preload="metadata" poster="/hero.jpeg" aria-hidden="true">
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#21130f]/90 via-[#2b1a13]/60 to-[#2b1a13]/10" />
      <div className="relative z-20 mx-auto flex min-h-[650px] max-w-7xl items-center px-6 py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#f0c884]"><span className="h-1.5 w-1.5 rounded-full bg-[#f0c884]" />Heaven Spices · Sri Lanka</p>
          <h1 className="max-w-xl font-serif text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#fffaf1] sm:text-6xl lg:text-7xl">A little island warmth for every meal.</h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/85 sm:text-lg">Bring the colour, aroma and character of Sri Lankan spices into the dishes you love to share.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/products" className="inline-flex items-center gap-2 rounded-full bg-[#b95632] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#943f24]">Shop spices <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/categories" className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#38251b]">Browse collections</Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-white/90">
            {["Ceylon spice favourites", "Flavour for every day"].map((item) => <span key={item} className="flex items-center gap-2"><Check className="h-4 w-4 text-[#f0c884]" strokeWidth={3} />{item}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
