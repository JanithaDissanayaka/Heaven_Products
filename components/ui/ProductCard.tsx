import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
    <article className="product-card">
      <div className="product-card-photo">
        <Image
          src={image}
          alt={`${name} package, ${imageNote}`}
          fill
          sizes="(max-width: 700px) 82vw, 290px"
          className="object-contain"
        />
      </div>
      <div className="product-card-content">
        <div className="product-card-meta">
          <span>Heaven Products</span>
          <span>{category}</span>
        </div>
        <h3>{name}</h3>
        <p className="product-card-description">{description}</p>
        {placeholderImage && <p className="product-image-note">{imageNote}</p>}
        <div className="product-card-purchase">
          <p className="product-card-price">
            <strong>{price}</strong><span> / {size}</span>
          </p>
          <Link href="/contact" className="product-card-link">
            Ask to order <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
