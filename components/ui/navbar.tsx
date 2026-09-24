"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";

const productLinks = [
  { href: "/products", label: "All products" },
  { href: "/products/new", label: "New arrivals" },
  { href: "/products/best-sellers", label: "Best sellers" },
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "Our story" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const closeMenu = () => {
    setMobileOpen(false);
    setProductsOpen(false);
  };

  return (
    <header className="absolute top-0 z-50 w-full border-b border-white/15 bg-[#061c2d]/50 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" onClick={closeMenu}>
          <span className="relative block h-11 w-[100px] overflow-hidden rounded-md bg-white">
            <Image src="/logo.jpeg" alt="Heaven Products" width={1195} height={896} priority className="absolute left-0 top-1/2 h-[75px] w-[100px] max-w-none -translate-y-1/2 object-fill" />
          </span>
        </Link>

        <div className="hidden h-full items-center gap-6 lg:flex">
          <Link href="/" className="border-b-2 border-white py-1 text-sm font-semibold text-white">Home</Link>
          <div className="relative h-full">
            <button type="button" aria-expanded={productsOpen} onClick={() => setProductsOpen((open) => !open)} className="flex h-full items-center gap-1 border-b-2 border-transparent text-sm font-medium text-white/85 transition-colors hover:text-white">
              Products <ChevronDown className={`h-4 w-4 transition-transform ${productsOpen ? "rotate-180" : ""}`} />
            </button>
            {productsOpen && (
              <div className="absolute left-1/2 top-[calc(100%-0.3rem)] w-52 -translate-x-1/2 rounded-xl border border-[#176db0]/10 bg-white p-2 shadow-xl shadow-slate-900/10">
                {productLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setProductsOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-slate-600 transition hover:bg-[#eaf4fb] hover:text-[#176db0]">{link.label}</Link>)}
              </div>
            )}
          </div>
          {navLinks.slice(1).map((link) => <Link key={link.href} href={link.href} className="border-b-2 border-transparent py-1 text-sm font-medium text-white/85 transition-colors hover:text-white">{link.label}</Link>)}
        </div>

        <div className="hidden items-center gap-1 lg:flex">
          <button type="button" aria-label="Search products" className="grid h-10 w-10 place-items-center rounded-full text-white/90 transition hover:bg-white/15 hover:text-white"><Search className="h-[19px] w-[19px]" /></button>
          <Link href="/cart" aria-label="Shopping bag" className="relative grid h-10 w-10 place-items-center rounded-full text-white/90 transition hover:bg-white/15 hover:text-white"><ShoppingBag className="h-[19px] w-[19px]" /><span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#176db0] px-1 text-[9px] font-bold text-white">0</span></Link>
          <Link href="/products" className="ml-3 rounded-full bg-[#176db0] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(23,109,176,0.22)] transition hover:bg-[#0d568f]">Shop products</Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <Link href="/cart" aria-label="Shopping bag" className="relative grid h-10 w-10 place-items-center rounded-full text-white/90 transition hover:bg-white/15 hover:text-white"><ShoppingBag className="h-[19px] w-[19px]" /><span className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[#176db0] px-1 text-[9px] font-bold text-white">0</span></Link>
          <button type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)} className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white/15">{mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-[#176db0]/10 bg-white px-4 py-3 shadow-lg lg:hidden">
          <div className="mx-auto max-w-7xl space-y-1">
            <Link href="/" onClick={closeMenu} className="block rounded-lg bg-[#eaf4fb] px-4 py-3 text-sm font-semibold text-[#176db0]">Home</Link>
            <button type="button" onClick={() => setProductsOpen((open) => !open)} className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-slate-700">Products <ChevronDown className={`h-4 w-4 transition-transform ${productsOpen ? "rotate-180" : ""}`} /></button>
            {productsOpen && <div className="ml-4 space-y-1 border-l border-[#176db0]/20 pl-3">{productLinks.map((link) => <Link key={link.href} href={link.href} onClick={closeMenu} className="block rounded-lg px-3 py-2 text-sm text-slate-600">{link.label}</Link>)}</div>}
            {navLinks.slice(1).map((link) => <Link key={link.href} href={link.href} onClick={closeMenu} className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-700">{link.label}</Link>)}
            <Link href="/products" onClick={closeMenu} className="mt-2 block rounded-full bg-[#176db0] px-4 py-3 text-center text-sm font-semibold text-white">Shop products</Link>
          </div>
        </div>
      )}
    </header>
  );
}
