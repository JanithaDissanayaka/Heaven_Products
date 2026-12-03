
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import "./globals.css";
import Navbar from "@/components/ui/navbar";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Heaven Spices | Flavour from Sri Lanka",
  description: "Shop aromatic Ceylon spices and everyday cooking favourites from Heaven Spices.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />

        <main className="flex-1">
          {children}
        </main>
        <footer className="bg-[#123b60] text-white">
          <div className="footer-invite border-b border-white/15 px-6 py-14 text-center sm:py-16">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.21em] text-[#b7ddf8]">For home cooks, hosts and curious palates</p>
            <h2 className="font-serif text-4xl font-normal leading-tight tracking-tight sm:text-5xl">Make room for<br /><em className="font-normal text-[#a9d7f7]">something delicious.</em></h2>
            <Link href="/products" className="mt-7 inline-flex items-center gap-5 bg-[#2878b9] px-6 py-4 text-xs font-bold text-white transition hover:bg-[#1e639d]">Find your flavour <ArrowRight size={17} /></Link>
          </div>
          <div className="mx-auto grid max-w-screen-2xl gap-10 px-6 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-14">
            <div>
              <Link href="/" aria-label="Heaven Spices home" className="inline-flex rounded-md bg-white p-1">
                <Image src="/logo.jpeg" alt="Heaven — Grab it for a better Eat" width={160} height={120} className="h-[72px] w-[96px] object-contain" />
              </Link>
              <p className="mt-4 max-w-lg text-sm leading-7 text-white/75">A little island warmth for every kitchen. Explore spices and blends made for the way you love to cook.</p>
              <div className="mt-5 flex items-center gap-3" aria-label="Follow Heaven Spices">
                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="footer-social"><svg viewBox="0 0 24 24" aria-hidden="true" className="h-[17px] w-[17px]" fill="currentColor"><path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5v3.1h2.7v8h3.2Z" /></svg></a>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="footer-social"><svg viewBox="0 0 24 24" aria-hidden="true" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r=".8" fill="currentColor" stroke="none" /></svg></a>
                <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok" className="footer-social"><svg viewBox="0 0 24 24" aria-hidden="true" className="h-[17px] w-[17px]" fill="currentColor"><path d="M19.6 7.1a6.7 6.7 0 0 1-4.1-1.4v8.2a6.3 6.3 0 1 1-6.3-6.3c.4 0 .8 0 1.2.1v3.5a2.9 2.9 0 1 0 1.8 2.7V2h3.5c.2 2.2 1.7 4 3.9 4.5v.6Z" /></svg></a>
              </div>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#b7ddf8]">Explore</p>
              <div className="mt-4 flex flex-col gap-3 text-base text-white/85"><Link href="/products">Shop spices</Link><Link href="/categories">Browse collections</Link><Link href="/about">Our story</Link></div>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#b7ddf8]">Get in touch</p>
              <Link className="mt-4 block text-sm leading-6 text-white/85" href="/contact">Questions about an order or ingredient?</Link>
              <a className="mt-4 inline-flex items-center gap-2 text-sm text-white/85 transition hover:text-white" href="mailto:hello@heavenproducts.lk"><Mail size={16} /> hello@heavenproducts.lk</a>
            </div>
          </div>
          <div className="border-t border-white/15 px-6 py-5 text-center text-sm text-white/65">© {new Date().getFullYear()} Heaven Spices. Made for good food.</div>
        </footer>
      </body>
    </html>
  );
}
