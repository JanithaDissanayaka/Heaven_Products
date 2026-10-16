import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Leaf, PackageCheck, Sparkles, Truck } from "lucide-react";

const favourites = [
  { name: "Ceylon Cinnamon", note: "Sweet, warm and unmistakably Sri Lankan", price: "From Rs. 1,250", position: "center 30%", tone: "#ead8bd" },
  { name: "Turmeric Powder", note: "Golden colour for everyday cooking", price: "From Rs. 890", position: "left 30%", tone: "#e8c976" },
  { name: "Whole Cardamom", note: "Small pods with a beautiful aroma", price: "From Rs. 1,480", position: "center 54%", tone: "#cad0a0" },
];

export default function Home() {
  return (
    <div className="home-page">
      <section className="video-hero">
        <video className="video-hero-media" autoPlay muted loop playsInline preload="metadata" poster="/hero.jpeg" aria-hidden="true">
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>
        <div className="video-hero-shade" />
        <div className="video-hero-content">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Heaven Spices · Sri Lanka</p>
          <h1>Bring the island<br />to your <em>table.</em></h1>
          <p className="video-hero-description">A pantry of vibrant Ceylon spices, thoughtfully sourced for the everyday meals and special gatherings that bring us together.</p>
          <div className="hero-actions">
            <Link href="/products" className="button button-coral">Explore our spices <ArrowRight size={17} /></Link>
            <Link href="/about" className="hero-text-link">Get to know us <ArrowRight size={16} /></Link>
          </div>
        </div>
        <div className="hero-scroll"><span>Discover Heaven</span><ArrowDown size={16} /></div>
        <div className="hero-side-note">GROWN WITH CARE · SHARED WITH LOVE</div>
      </section>

      <div className="promise-strip">
        <span><Leaf size={18} /> Sri Lankan goodness</span><i />
        <span><Sparkles size={18} /> Carefully selected</span><i />
        <span><PackageCheck size={18} /> Packed fresh</span><i />
        <span><Truck size={18} /> Island-wide delivery</span>
      </div>

      <section className="section favourites-section">
        <div className="section-heading">
          <div><p className="eyebrow">The well-loved essentials</p><h2>A good kitchen<br />starts <em>right here.</em></h2></div>
          <Link href="/products" className="round-link" aria-label="View all spices"><ArrowRight size={20} /></Link>
        </div>
        <div className="favourites-grid">
          {favourites.map((item, index) => <Link href="/products" key={item.name} className="favourite-card">
            <div className="favourite-photo" style={{ backgroundColor: item.tone }}>
              <Image src="/hero.jpeg" alt={item.name} fill sizes="(max-width: 700px) 90vw, 30vw" style={{ objectPosition: item.position }} className="object-cover" />
              <span className="product-index">0{index + 1}</span><span className="product-arrow"><ArrowRight size={17} /></span>
            </div>
            <div className="product-meta"><span>HEAVEN PANTRY</span><span>{item.price}</span></div>
            <h3>{item.name}</h3><p>{item.note}</p>
          </Link>)}
        </div>
        <Link href="/products" className="all-products-link">Browse the full collection <ArrowRight size={16} /></Link>
      </section>

      <section className="story-panel">
        <div className="story-art"><Image src="/hero.jpeg" alt="A colourful collection of ingredients for Sri Lankan cooking" fill sizes="(max-width: 800px) 100vw, 50vw" className="object-cover" /></div>
        <div className="story-copy"><p className="eyebrow">A little closer to home</p><h2>Flavour with<br /><em>a sense of place.</em></h2><p>Good food has a way of bringing everyone together. We gather the spices that have always belonged in our kitchens and make them easy to bring into yours.</p><Link href="/about" className="button button-outline">Our story <ArrowRight size={17} /></Link><span className="story-flower">✳</span></div>
      </section>

      <section className="closing-note"><p className="eyebrow">For home cooks, hosts and curious palates</p><h2>Make room for<br /><em>something delicious.</em></h2><Link href="/products" className="button button-green">Find your flavour <ArrowRight size={17} /></Link></section>
    </div>
  );
}
