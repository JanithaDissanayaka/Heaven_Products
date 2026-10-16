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
        border border-[#e3dacb]
        bg-white
        shadow-sm
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-xl
        hover:shadow-[#342e25]/10
      "
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-[#eee7dc]">
        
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
              text-sm font-semibold
              text-[#a94e32]
              shadow-sm
            "
          >
            {category}
          </span>
        </div>
      </div>

      {/* Product Details */}
      <CardContent className="p-6 sm:p-7">
        <h3
          className="
            font-serif text-2xl
            font-normal
            text-[#29251f]
            transition-colors
            group-hover:text-[#a94e32]
          "
        >
          {name}
        </h3>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-semibold text-[#a94e32]">
            ${price.toFixed(2)}
          </span>

          <span className="text-xs font-medium text-[#766f65]">
            Spice cupboard favourite
          </span>
        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className="border-t border-[#e3dacb] bg-[#faf7f1] p-5">
        <Link
          href="/contact"
          className="
            flex w-full
            items-center justify-center gap-2
            bg-[#a94e32]
            px-5 py-4
            text-xs font-semibold
            text-white
            shadow-md
            shadow-[#a94e32]/20
            transition-all duration-300
            hover:bg-[#8e3f29]
            hover:shadow-lg
          "
        >
          Ask about this spice
        </Link>
      </CardFooter>
    </Card>
  );
}
