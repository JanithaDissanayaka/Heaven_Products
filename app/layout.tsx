
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Cinzel, Geist, Geist_Mono, Noto_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/navbar";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { publicAsset } from "@/lib/public-asset";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
});

type PublicBackgroundStyles = CSSProperties & {
  "--map-background-image": string;
  "--parchment-background-image": string;
  "--sourcing-story-background-image": string;
};

const publicBackgroundStyles: PublicBackgroundStyles = {
  "--map-background-image": `url("${publicAsset("/Product%20Packegs/map.jpeg")}")`,
  "--parchment-background-image": `url("${publicAsset("/Product%20Packegs/background.jpeg")}")`,
  "--sourcing-story-background-image": `url("${publicAsset("/Product%20Packegs/section4.jpeg")}")`,
};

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
      className={`${geistSans.variable} ${geistMono.variable} ${cinzel.variable} ${notoSerif.variable} h-full antialiased`}
      style={publicBackgroundStyles}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />

        <div className="flex-1">
          {children}
        </div>
        <footer className="site-footer">
          <div className="footer-invite">
            <p className="eyebrow">For home cooks, hosts and curious palates</p>
            <h2>Make room for<br /><em>something delicious.</em></h2>
            <Link href="/products" className="footer-invite-link">Find your flavour <ArrowRight size={17} /></Link>
          </div>
          <section className="sourcing-story" aria-labelledby="sourcing-story-heading">
            <div className="sourcing-story-content">
              <h2 id="sourcing-story-heading">Why Heaven Products Taste Different</h2>
              <p>
                Great cooking starts with fresh ingredients, yet most spices sit
                in supply chains for months—or years—until all that’s left is
                colored dust.
              </p>
              <p>
                We source directly from trusted growers, skip the middlemen, and
                mill in small batches to lock in natural oils and bold aroma.
                When you open a pack of Heaven Products, you don’t just see the
                color—you smell the harvest.
              </p>
              <Link href="/about" className="sourcing-story-link">
                Read Our Sourcing Story <ArrowRight size={17} />
              </Link>
            </div>
          </section>
          <div className="footer-columns">
            <div>
              <Link href="/" aria-label="Heaven Products home" className="footer-logo">
                HEAVEN PRODUCTS
              </Link>
              <p className="footer-copy">A little island warmth for every kitchen. Explore spices and blends made for the way you love to cook.</p>
              <div className="footer-socials" aria-label="Follow Heaven Spices">
                <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="footer-social"><svg viewBox="0 0 24 24" aria-hidden="true" className="h-[17px] w-[17px]" fill="currentColor"><path d="M13.4 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5v3.1h2.7v8h3.2Z" /></svg></a>
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="footer-social"><svg viewBox="0 0 24 24" aria-hidden="true" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r=".8" fill="currentColor" stroke="none" /></svg></a>
                <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok" className="footer-social"><svg viewBox="0 0 24 24" aria-hidden="true" className="h-[17px] w-[17px]" fill="currentColor"><path d="M19.6 7.1a6.7 6.7 0 0 1-4.1-1.4v8.2a6.3 6.3 0 1 1-6.3-6.3c.4 0 .8 0 1.2.1v3.5a2.9 2.9 0 1 0 1.8 2.7V2h3.5c.2 2.2 1.7 4 3.9 4.5v.6Z" /></svg></a>
              </div>
            </div>
            <div>
              <p className="footer-label">Explore</p>
              <div className="footer-links"><Link href="/products">Shop spices</Link><Link href="/categories">Browse collections</Link><Link href="/about">Our story</Link></div>
            </div>
            <div>
              <p className="footer-label">Get in touch</p>
              <div className="footer-links">
                <Link href="/contact">Questions about an order or ingredient?</Link>
                <a className="inline-flex items-center gap-2" href="mailto:hello@heavenproducts.lk"><Mail size={16} /> hello@heavenproducts.lk</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">© {new Date().getFullYear()} Heaven Spices. Made for good food.</div>
        </footer>
      </body>
    </html>
  );
}
