
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/navbar";
import Link from "next/link";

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
        <footer className="bg-[#2b1a13] text-[#f8efe3]">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
            <div>
              <p className="font-serif text-2xl font-semibold">Heaven <span className="text-[#d6a65e]">Spices</span></p>
              <p className="mt-3 max-w-sm text-sm leading-6 text-[#f8efe3]/70">A little island warmth for every kitchen. Explore spices and blends made for the way you love to cook.</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d6a65e]">Explore</p>
              <div className="mt-3 flex flex-col gap-2 text-sm text-[#f8efe3]/80"><Link href="/products">Shop spices</Link><Link href="/categories">Browse collections</Link><Link href="/about">Our story</Link></div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#d6a65e]">Get in touch</p>
              <Link className="mt-3 inline-block text-sm text-[#f8efe3]/80" href="/contact">Questions about an order or ingredient?</Link>
            </div>
          </div>
          <div className="border-t border-white/10 px-6 py-4 text-center text-xs text-[#f8efe3]/55">© {new Date().getFullYear()} Heaven Spices. Made for good food.</div>
        </footer>
      </body>
    </html>
  );
}
