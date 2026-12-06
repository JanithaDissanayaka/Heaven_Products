import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Leaf,
  PackageCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { products } from "@/lib/products";
import { publicAsset } from "@/lib/public-asset";
import VintageCardCorners from "@/components/ui/VintageCardCorners";

const favourites = products.filter((product) => product.featured);

export default function Home() {
  return (
    <main className="home-page">
      <section className="video-hero">
        <video
          className="video-hero-media"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={publicAsset("/hero.jpeg")}
          aria-hidden="true"
        >
          <source src={publicAsset("/video/hero.mp4")} type="video/mp4" />
        </video>
        <div className="video-hero-shade" />
        <div className="video-hero-content">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-line" /> Heaven Spices · Sri Lanka
          </p>
          <h1>
            Bring Ceylon&apos;s flavour
            <br />
            to your <em>kitchen.</em>
          </h1>
          <p className="video-hero-description">
            Explore vibrant Sri Lankan spices, carefully selected to bring rich
            aroma and authentic flavour to everyday meals and special occasions.
          </p>
          <div className="hero-actions">
            <Link href="/products" className="button button-primary">
              Explore our spices <ArrowRight size={17} />
            </Link>
            <Link href="/about" className="hero-text-link">
              Get to know us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Discover Heaven</span>
          <ArrowDown size={16} />
        </div>
        <div className="hero-side-note">GROWN WITH CARE · SHARED WITH LOVE</div>
      </section>

      <div className="post-hero-map">
        <div className="post-hero-map-background" aria-hidden="true" />
        <div className="post-hero-map-content">
          <div className="promise-strip" aria-label="Our promises">
            <span><Leaf size={18} /> Sri Lankan goodness</span>
            <i />
            <span><Sparkles size={18} /> Carefully selected</span>
            <i />
            <span><PackageCheck size={18} /> Packed fresh</span>
            <i />
            <span><Truck size={18} /> Island-wide delivery</span>
          </div>

          <section className="section favourites-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">The well-loved essentials</p>
                <h2>
                  A good kitchen
                  <br />
                  starts <em>right here.</em>
                </h2>
              </div>
              <Link href="/products" className="round-link" aria-label="View all spices">
                <ArrowRight size={20} />
              </Link>
            </div>
            <div className="favourites-grid">
              {favourites.map((item) => (
                <Link href="/products" key={item.name} className="favourite-card heritage-card heritage-card-interactive">
                  <VintageCardCorners />
                  <h3>{item.name}</h3>
                  <div className="favourite-photo">
                    <Image
                      src={publicAsset(item.image)}
                      alt={`${item.name} 500 g package`}
                      fill
                      sizes="(max-width: 700px) 90vw, 30vw"
                      className="object-contain"
                    />
                  </div>
                  <p>{item.description}</p>
                  <div className="product-meta">
                    <span>{item.size} PACK</span><span>{item.price}</span>
                  </div>
                  <span className="product-card-link favourite-card-cta heritage-card-button">
                    Shop now <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
            <Link href="/products" className="all-products-link">
              Browse the full collection <ArrowRight size={16} />
            </Link>
          </section>

          <section className="brand-intro">
            <div className="brand-intro-inner">
              <p className="eyebrow">A taste of the tropics</p>
              <h2>HEAVEN PRODUCTS</h2>
              <p>
                Rooted in Sri Lanka’s rich agricultural heritage,{" "}
                <strong>Heaven Products</strong> brings the pure, unadulterated
                taste of the tropics straight to your table. Our curated
                collection features golden organic kithul treacle, cold-pressed
                coconut goods, sun-ripened dehydrated fruits, and single-origin
                teas. Cultivated in nutrient-dense soils across varying island
                elevations, every product is harvested at peak ripeness to
                guarantee unmatched freshness and natural goodness.
              </p>
            </div>
          </section>
        </div>
      </div>

      <section className="story-panel">
        <div className="story-art">
          <Image
            src={publicAsset("/Product%20Packegs/section3.jpeg")}
            alt="Bowls of colorful spices ready for Sri Lankan cooking"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="story-copy">
          <p className="eyebrow">A little closer to home</p>
          <h2>
            Flavour with
            <br />
            <em>a sense of place.</em>
          </h2>
          <p>
            Good food has a way of bringing everyone together. We gather the
            spices that have always belonged in our kitchens and make them easy
            to bring into yours.
          </p>
          <Link href="/about" className="button button-outline">
            Our story <ArrowRight size={17} />
          </Link>
          <span className="story-flower" aria-hidden="true">✳</span>
        </div>
      </section>
    </main>
  );
}
