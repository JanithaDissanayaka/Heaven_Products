import Image from "next/image";
import Link from "next/link";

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
        border border-[#dfd1bd]
        bg-white
        shadow-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-xl
        hover:shadow-[#73351f]/10
      "
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-[#f2e9d9]">
        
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
              text-[#73351f]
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
            text-[#38251b]
            transition-colors
            group-hover:text-[#a5472c]
          "
        >
          {name}
        </h3>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-bold text-[#73351f]">
            ${price.toFixed(2)}
          </span>

          <span className="text-xs font-medium text-[#75634f]">
            Spice cupboard favourite
          </span>
        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className="border-t border-[#dfd1bd] bg-[#fffdf8] p-4">
        <Link
          href="/contact"
          className="
            flex w-full
            items-center justify-center gap-2
            rounded-full
            bg-[#73351f]
            px-5 py-3
            text-sm font-semibold
            text-white
            shadow-md
            shadow-[#73351f]/20
            transition-all duration-300
            hover:bg-[#542615]
            hover:shadow-lg
          "
        >
          Ask about this spice
        </Link>
      </CardFooter>
    </Card>
  );
}
