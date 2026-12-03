"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const productLinks = [
  { href: "/products", label: "All products" },
  { href: "/categories", label: "Whole spices" },
  { href: "/categories", label: "Spice blends" },
];

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "Collections" },
  { href: "/about", label: "Our story" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const closeMenu = () => { setMobileOpen(false); setProductsOpen(false); };

  return (
    <header className="site-header">
      <nav className="site-nav">
        <Link href="/" className="brand-mark" onClick={closeMenu} aria-label="Heaven Spices home">
          <span className="brand-image"><Image src="/logo.jpeg" alt="Heaven" width={1195} height={896} priority /></span>
          <span className="brand-name">SPICES<b>FROM SRI LANKA</b></span>
        </Link>
        <div className="desktop-nav">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={`nav-link${pathname === "/" ? " is-active" : ""}`}>Home</Link>
          <div className="nav-dropdown">
            <button type="button" aria-expanded={productsOpen} onClick={() => setProductsOpen((open) => !open)} className={`nav-link nav-dropdown-trigger${["/products", "/categories"].includes(pathname) ? " is-active" : ""}`}>Shop <ChevronDown size={14} className={productsOpen ? "is-rotated" : ""} /></button>
            {productsOpen && <div className="dropdown-menu">{productLinks.map((link) => <Link key={link.label} href={link.href} onClick={() => setProductsOpen(false)}>{link.label}</Link>)}</div>}
          </div>
          {navLinks.slice(1).map((link) => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={`nav-link${pathname === link.href ? " is-active" : ""}`}>{link.label}</Link>)}
        </div>
        <div className="nav-actions">
          <Link href="/products" className="bag-link" aria-label="Browse spices"><ShoppingBag size={18} /></Link>
          <Link href="/products" className="nav-shop">Shop spices <span>↗</span></Link>
          <button type="button" aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)} className="menu-toggle">{mobileOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </nav>
      {mobileOpen && <div className="mobile-nav">
        <Link href="/" onClick={closeMenu}>Home</Link><button type="button" onClick={() => setProductsOpen((open) => !open)}>Shop <ChevronDown size={15} /></button>
        {productsOpen && <div className="mobile-subnav">{productLinks.map((link) => <Link key={link.label} href={link.href} onClick={closeMenu}>{link.label}</Link>)}</div>}
        {navLinks.slice(1).map((link) => <Link key={link.href} href={link.href} onClick={closeMenu}>{link.label}</Link>)}
        <Link href="/products" onClick={closeMenu} className="mobile-shop">Shop spices <span>↗</span></Link>
      </div>}
    </header>
  );
}
