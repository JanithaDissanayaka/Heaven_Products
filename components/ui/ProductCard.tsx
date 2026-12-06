import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import VintageCardCorners from "@/components/ui/VintageCardCorners";
import { publicAsset } from "@/lib/public-asset";

interface ProductCardProps {
  name: string;
  category: string;
  description: string;
  size: string;
  price: string;
  image: string;
  placeholderImage: boolean;
}

export default function ProductCard({
  name,
  category,
  description,
  size,
  price,
  image,
  placeholderImage,
}: ProductCardProps) {
  const imageNote = placeholderImage
    ? "Image shown is the 500 g pack for reference."
    : "500 g product package";

  return (
    <article className="product-card heritage-card heritage-card-interactive">
      <VintageCardCorners />
      <div className="product-card-content">
        <div className="product-card-meta">
          {category}
        </div>
        <h3>{name}</h3>
        <div className="product-card-photo">
          <Image
            src={publicAsset(image)}
            alt={`${name} package, ${imageNote}`}
            fill
            sizes="(max-width: 700px) 66vw, 220px"
            className="object-contain"
          />
        </div>
        <p className="product-card-description">{description}</p>
        {placeholderImage && <p className="product-image-note">{imageNote}</p>}
        <div className="product-card-purchase">
          <p className="product-card-price">
            <strong>{price}</strong><span> / {size}</span>
          </p>
          <Link href="/contact" className="product-card-link heritage-card-button">
            Ask to order <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
