"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProductCard from "@/components/ui/ProductCard";
import type { Product } from "@/lib/products";

interface ProductCarouselProps {
  size: string;
  products: Product[];
  placeholderImage?: boolean;
}

export default function ProductCarousel({
  size,
  products,
  placeholderImage = false,
}: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const trackId = `products-${size.replace(/\s+/g, "-")}`;

  function scroll(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    track.scrollBy({
      left: direction * Math.min(track.clientWidth * 0.8, 420),
      behavior: "smooth",
    });
  }

  return (
    <section className="product-carousel" aria-label={`${size} spice packs`}>
      <div className="product-carousel-header">
        <div>
          <p className="eyebrow">Find your pack</p>
          <h2>{size} packs</h2>
        </div>
        <div className="carousel-controls">
          <button
            type="button"
            aria-label={`Previous ${size} products`}
            aria-controls={trackId}
            onClick={() => scroll(-1)}
          >
            <ArrowLeft size={17} />
          </button>
          <button
            type="button"
            aria-label={`Next ${size} products`}
            aria-controls={trackId}
            onClick={() => scroll(1)}
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
      <div
        ref={trackRef}
        id={trackId}
        className="product-carousel-track"
        role="region"
        aria-label={`${size} products`}
        aria-roledescription="carousel"
        tabIndex={0}
      >
        {products.map((product) => (
          <ProductCard
            key={`${size}-${product.name}`}
            {...product}
            size={size}
            placeholderImage={placeholderImage}
          />
        ))}
      </div>
    </section>
  );
}
