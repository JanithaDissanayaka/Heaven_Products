"use client";

import Link from "next/link";
import { ArrowRight, Check, Play } from "lucide-react";
import { useEffect, useRef } from "react";

export default function HeroBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5;
    }
  }, []);

  return (
    <section className="relative isolate min-h-[620px] overflow-hidden bg-black">
      <video ref={videoRef} className="absolute inset-0 -z-30 h-full w-full object-cover object-center lg:object-[68%_center]" autoPlay muted loop playsInline preload="metadata" poster="/hero.jpeg" aria-hidden="true">
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className="mx-auto flex min-h-[620px] max-w-7xl items-center px-6 py-16 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.19em] text-white drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)]"><span className="h-1.5 w-1.5 rounded-full bg-white" />Heaven products</p>
          <h1 className="max-w-xl text-4xl font-bold leading-[1.02] tracking-[-0.05em] text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.85)] sm:text-5xl lg:text-6xl">Good food starts with <span className="text-white">good choices.</span></h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] sm:text-lg">Quality spices and everyday essentials, thoughtfully selected for the meals you love to share.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/products" className="inline-flex items-center gap-2 rounded-full bg-[#2592d2] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition hover:bg-[#47a9df]">Explore products <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/about" className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#08304f]"><Play className="h-3.5 w-3.5 fill-current" />Our story</Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            {["Carefully selected", "Quality you can trust"].map((item) => <span key={item} className="flex items-center gap-2"><Check className="h-4 w-4 text-white" strokeWidth={3} />{item}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
