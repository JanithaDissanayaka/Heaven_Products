"use client";

import Image from "next/image";
import { ShoppingCart } from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

interface ProductCardProps {
  name: string;
  category: string;
  price: number;
  image: string;
  hoverImage: string;
}

export default function ProductCard({
  name,
  category,
  price,
  image,
  hoverImage,
}: ProductCardProps) {
  return (
    <Card
      className="
        group overflow-hidden
        border border-[#176db0]/15
        bg-white
        shadow-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-xl
        hover:shadow-[#176db0]/15
      "
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-[#eaf4fb]">
        
        {/* Normal Image */}
        <Image
          src={image}
          alt={name}
          fill
          className="
            object-cover
            transition-all duration-500
            group-hover:scale-105
            group-hover:opacity-0
          "
        />

        {/* Hover Image */}
        <Image
          src={hoverImage}
          alt={`${name} alternate view`}
          fill
          className="
            object-cover
            opacity-0
            transition-all duration-500
            group-hover:scale-105
            group-hover:opacity-100
          "
        />

        {/* Category Badge */}
        <div className="absolute left-4 top-4">
          <span
            className="
              rounded-full
              bg-white/95
              px-3 py-1.5
              text-xs font-semibold
              text-[#176db0]
              shadow-sm
            "
          >
            {category}
          </span>
        </div>
      </div>

      {/* Product Details */}
      <CardContent className="p-5">
        <h3
          className="
            text-lg
            font-semibold
            text-[#12314a]
            transition-colors
            group-hover:text-[#176db0]
          "
        >
          {name}
        </h3>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-bold text-[#176db0]">
            ${price.toFixed(2)}
          </span>

          <span className="text-xs font-medium text-[#176db0]/65">
            In Stock
          </span>
        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className="border-t border-[#176db0]/10 bg-[#f8fbfd] p-4">
        <button
          className="
            flex w-full
            items-center justify-center gap-2
            rounded-full
            bg-[#176db0]
            px-5 py-3
            text-sm font-semibold
            text-white
            shadow-md
            shadow-[#176db0]/20
            transition-all duration-300
            hover:bg-[#0d568f]
            hover:shadow-lg
          "
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>
      </CardFooter>
    </Card>
  );
}
