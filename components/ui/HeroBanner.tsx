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
    <section className="relative isolate min-h-[760px] overflow-hidden bg-[#0b2438]">
      <video ref={videoRef} className="absolute inset-0 z-0 h-full w-full object-cover object-center lg:object-[68%_center]" autoPlay muted loop playsInline preload="metadata" poster="/hero.jpeg" aria-hidden="true">
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#071827]/90 via-[#0b2438]/68 to-[#0b2438]/15" />
      <div className="relative z-20 mx-auto flex min-h-[760px] max-w-screen-2xl items-center px-6 pb-12 pt-28 sm:px-10 lg:px-14">
        <div className="max-w-4xl">
          <p className="mb-7 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.22em] text-[#f1bd5f] sm:text-base"><span className="h-2 w-2 rounded-full bg-[#f1bd5f]" />Heaven Spices · Sri Lanka</p>
          <h1 className="max-w-4xl font-serif text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#fffdf8] sm:text-7xl lg:text-8xl">A little island warmth for every meal.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/90 sm:text-xl sm:leading-9">Bring the colour, aroma and character of Sri Lankan spices into the dishes you love to share.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/products" className="inline-flex items-center gap-3 rounded-full bg-[#176db0] px-7 py-4 text-base font-bold text-white shadow-lg transition hover:bg-[#0d568f] sm:text-lg">Shop spices <ArrowRight className="h-5 w-5" /></Link>
            <Link href="/categories" className="inline-flex items-center gap-3 rounded-full border border-white/50 bg-white/5 px-7 py-4 text-base font-semibold text-white transition hover:bg-white hover:text-[#102d46] sm:text-lg">Browse collections</Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 text-base font-medium text-white/95">
            {["Ceylon spice favourites", "Flavour for every day"].map((item) => <span key={item} className="flex items-center gap-2"><Check className="h-5 w-5 text-[#f1bd5f]" strokeWidth={3} />{item}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
