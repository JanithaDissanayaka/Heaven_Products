"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Search,
  ShoppingCart,
  User,
  ChevronDown,
} from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-black text-white">
            <span className="text-lg font-bold">H</span>
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-bold leading-none tracking-tight">
              Heaven
            </span>
            <span className="text-xs font-medium text-zinc-500">
              Products
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">

          <Link
            href="/"
            className="text-sm font-medium text-zinc-900 transition-colors hover:text-zinc-500"
          >
            Home
          </Link>

          {/* Products Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className="flex items-center gap-1 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950"
            >
              Products
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  productsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {productsOpen && (
              <div className="absolute left-1/2 top-full mt-3 w-52 -translate-x-1/2 rounded-xl border bg-white p-2 shadow-lg">
                <Link
                  href="/products"
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-zinc-100"
                  onClick={() => setProductsOpen(false)}
                >
                  All Products
                </Link>

                <Link
                  href="/products/new"
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-zinc-100"
                  onClick={() => setProductsOpen(false)}
                >
                  New Arrivals
                </Link>

                <Link
                  href="/products/best-sellers"
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-zinc-100"
                  onClick={() => setProductsOpen(false)}
                >
                  Best Sellers
                </Link>

                <Link
                  href="/products/sale"
                  className="block rounded-lg px-3 py-2 text-sm hover:bg-zinc-100"
                  onClick={() => setProductsOpen(false)}
                >
                  Sale
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/categories"
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950"
          >
            Categories
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950"
          >
            About
          </Link>

          <Link
            href="/contact"
            className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950"
          >
            Contact
          </Link>
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">

          {/* Search */}
          <button
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-zinc-100"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Account */}
          <Link
            href="/account"
            aria-label="Account"
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-zinc-100"
          >
            <User className="h-5 w-5" />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-zinc-100"
          >
            <ShoppingCart className="h-5 w-5" />

            <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
              0
            </span>
          </Link>

          {/* CTA */}
          <Link
            href="/products"
            className="ml-2 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            Shop Now
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-1 md:hidden">

          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-zinc-100"
          >
            <ShoppingCart className="h-5 w-5" />

            <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
              0
            </span>
          </Link>

          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-zinc-100"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="border-t bg-white md:hidden">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">

            <div className="flex flex-col gap-1">

              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-zinc-100"
              >
                Home
              </Link>

              {/* Mobile Products */}
              <button
                onClick={() => setProductsOpen(!productsOpen)}
                className="flex items-center justify-between rounded-lg px-3 py-3 text-left text-sm font-medium hover:bg-zinc-100"
              >
                Products

                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    productsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {productsOpen && (
                <div className="ml-3 border-l pl-3">
                  <Link
                    href="/products"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100"
                  >
                    All Products
                  </Link>

                  <Link
                    href="/products/new"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100"
                  >
                    New Arrivals
                  </Link>

                  <Link
                    href="/products/best-sellers"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100"
                  >
                    Best Sellers
                  </Link>

                  <Link
                    href="/products/sale"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100"
                  >
                    Sale
                  </Link>
                </div>
              )}

              <Link
                href="/categories"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-zinc-100"
              >
                Categories
              </Link>

              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-zinc-100"
              >
                About
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-zinc-100"
              >
                Contact
              </Link>

              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-zinc-100"
              >
                Account
              </Link>

              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-lg bg-black px-4 py-3 text-center text-sm font-medium text-white hover:bg-zinc-800"
              >
                Shop Now
              </Link>

            </div>
          </div>
        </div>
      )}
    </header>
  );
}