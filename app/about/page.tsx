import { HeartHandshake, Leaf, Sparkles } from "lucide-react";
import PageIntro from "@/components/ui/PageIntro";
import VintageCardCorners from "@/components/ui/VintageCardCorners";

const values = [
  { title: "A love of flavour", description: "We believe spices can turn simple ingredients into something worth gathering around.", icon: Sparkles },
  { title: "Rooted in Sri Lanka", description: "Our collection celebrates the island's rich relationship with fragrant, colourful spices.", icon: Leaf },
  { title: "For sharing", description: "The best meals are the ones passed around the table, made your way and enjoyed together.", icon: HeartHandshake },
];

export default function AboutPage() {
  return (
    <main className="parchment-page">
      <PageIntro
        eyebrow="Our story"
        title={<>A little warmth, <span>from our island.</span></>}
        description="Heaven Spices is here to make it easier to bring the character of Sri Lankan spices into your everyday cooking."
      />
      <section className="content-section">
        <div className="content-inner">
          <div className="story-intro">
            <div>
              <p className="eyebrow">The Heaven table</p>
              <h2>A good meal has a way of bringing us together.</h2>
            </div>
            <p>
              Every kitchen has its own rhythm: a pot simmering, a pinch added
              by instinct, a recipe shared across generations. We celebrate that
              everyday magic with spices that invite you to cook, taste and make
              each dish your own.
            </p>
          </div>
          <div className="value-grid">
            {values.map(({ title, description, icon: Icon }) => (
              <article key={title} className="value-card heritage-card">
                <VintageCardCorners />
                <h3>{title}</h3>
                <div className="value-card-icon"><Icon size={38} /></div>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
