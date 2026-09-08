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
    <header className="sticky top-0 z-50 w-full border-b border-[#106AB8]/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* ================= LOGO ================= */}
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setMobileOpen(false)}
        >
          {/* Heaven Logo */}
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[#EAF5FC]">
            <img
              src="/logo.png"
              alt="Heaven Products"
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-bold leading-none tracking-tight text-gray-900">
              Heaven
            </span>

            <span className="mt-1 text-[11px] font-medium tracking-wide text-[#106AB8]">
              PRODUCTS
            </span>
          </div>
        </Link>

        {/* ================= DESKTOP NAVIGATION ================= */}
        <div className="hidden items-center gap-8 md:flex">

          {/* Home */}
          <Link
            href="/"
            className="text-sm font-semibold text-[#106AB8] transition-colors hover:text-[#075A9F]"
          >
            Home
          </Link>

          {/* Products Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className="flex items-center gap-1 text-sm font-medium text-gray-700 transition-colors hover:text-[#106AB8]"
            >
              Products

              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  productsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {productsOpen && (
              <div className="absolute left-1/2 top-full mt-4 w-56 -translate-x-1/2 rounded-2xl border border-[#106AB8]/10 bg-white p-2 shadow-xl shadow-[#106AB8]/10">

                <Link
                  href="/products"
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
                  onClick={() => setProductsOpen(false)}
                >
                  All Products
                </Link>

                <Link
                  href="/products/new"
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
                  onClick={() => setProductsOpen(false)}
                >
                  New Arrivals
                </Link>

                <Link
                  href="/products/best-sellers"
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
                  onClick={() => setProductsOpen(false)}
                >
                  Best Sellers
                </Link>

                <Link
                  href="/products/sale"
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
                  onClick={() => setProductsOpen(false)}
                >
                  Sale
                </Link>
              </div>
            )}
          </div>

          {/* Categories */}
          <Link
            href="/categories"
            className="text-sm font-medium text-gray-700 transition-colors hover:text-[#106AB8]"
          >
            Categories
          </Link>

          {/* About */}
          <Link
            href="/about"
            className="text-sm font-medium text-gray-700 transition-colors hover:text-[#106AB8]"
          >
            About
          </Link>

          {/* Contact */}
          <Link
            href="/contact"
            className="text-sm font-medium text-gray-700 transition-colors hover:text-[#106AB8]"
          >
            Contact
          </Link>
        </div>

        {/* ================= DESKTOP ACTIONS ================= */}
        <div className="hidden items-center gap-2 md:flex">

          {/* Search */}
          <button
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition-all hover:bg-[#EAF5FC] hover:text-[#106AB8]"
          >
            <Search className="h-5 w-5" />
          </button>

          {/* Account */}
          <Link
            href="/account"
            aria-label="Account"
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition-all hover:bg-[#EAF5FC] hover:text-[#106AB8]"
          >
            <User className="h-5 w-5" />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition-all hover:bg-[#EAF5FC] hover:text-[#106AB8]"
          >
            <ShoppingCart className="h-5 w-5" />

            <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#106AB8] px-1 text-[10px] font-bold text-white">
              0
            </span>
          </Link>

          {/* CTA */}
          <Link
            href="/products"
            className="ml-3 rounded-full bg-[#106AB8] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#106AB8]/20 transition-all hover:bg-[#075A9F] hover:shadow-lg hover:shadow-[#106AB8]/25"
          >
            Shop Now
          </Link>
        </div>

        {/* ================= MOBILE ACTIONS ================= */}
        <div className="flex items-center gap-1 md:hidden">

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
          >
            <ShoppingCart className="h-5 w-5" />

            <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#106AB8] px-1 text-[10px] font-bold text-white">
              0
            </span>
          </Link>

          {/* Menu */}
          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </nav>

      {/* ================= MOBILE NAVIGATION ================= */}
      {mobileOpen && (
        <div className="border-t border-[#106AB8]/10 bg-white md:hidden">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">

            <div className="flex flex-col gap-1">

              {/* Home */}
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-[#106AB8] transition hover:bg-[#EAF5FC]"
              >
                Home
              </Link>

              {/* Products */}
              <button
                onClick={() => setProductsOpen(!productsOpen)}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
              >
                Products

                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    productsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {productsOpen && (
                <div className="ml-4 border-l-2 border-[#106AB8]/20 pl-3">

                  <Link
                    href="/products"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm text-gray-600 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
                  >
                    All Products
                  </Link>

                  <Link
                    href="/products/new"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm text-gray-600 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
                  >
                    New Arrivals
                  </Link>

                  <Link
                    href="/products/best-sellers"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm text-gray-600 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
                  >
                    Best Sellers
                  </Link>

                  <Link
                    href="/products/sale"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-2.5 text-sm text-gray-600 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
                  >
                    Sale
                  </Link>
                </div>
              )}

              {/* Categories */}
              <Link
                href="/categories"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
              >
                Categories
              </Link>

              {/* About */}
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
              >
                About
              </Link>

              {/* Contact */}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
              >
                Contact
              </Link>

              {/* Account */}
              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-[#EAF5FC] hover:text-[#106AB8]"
              >
                Account
              </Link>

              {/* Shop Now */}
              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-full bg-[#106AB8] px-4 py-3 text-center text-sm font-semibold text-white shadow-md shadow-[#106AB8]/20 transition hover:bg-[#075A9F]"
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