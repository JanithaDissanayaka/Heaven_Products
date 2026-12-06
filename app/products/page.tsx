import PageIntro from "@/components/ui/PageIntro";
import ProductCarousel from "@/components/ui/ProductCarousel";
import { products } from "@/lib/products";

export default function ProductsPage() {
  return (
    <main className="interior-page">
      <PageIntro
        eyebrow="The spice cupboard"
        title={<>Find your perfect <span>spice pack.</span></>}
        description="Explore Heaven spices in sizes for every kitchen, from everyday essentials to smaller pantry packs."
      />
      <section className="catalog-section">
        <div className="content-inner">
          <div className="catalog-note heritage-card">
            <div>
              <h2>A little spice goes a long way.</h2>
              <p>
                Choose a pack size and ask us for today’s price. Smaller-pack
                photos are placeholders using the 500 g product images.
              </p>
            </div>
            <span>Choose your size</span>
          </div>
          <div className="product-carousels">
            <ProductCarousel size="500 g" products={products} />
            <ProductCarousel size="250 g" products={products} placeholderImage />
            <ProductCarousel size="100 g" products={products} placeholderImage />
            <ProductCarousel size="50 g" products={products} placeholderImage />
          </div>
        </div>
      </section>
    </main>
  );
}
