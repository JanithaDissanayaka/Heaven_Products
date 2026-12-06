import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ui/ContactForm";
import PageIntro from "@/components/ui/PageIntro";

const contactDetails = [{ label: "Email us", value: "hello@heavenproducts.lk", icon: Mail }, { label: "Call us", value: "+94 11 000 0000", icon: Phone }, { label: "Based in", value: "Sri Lanka", icon: MapPin }];

export default function ContactPage() {
  return (
    <main className="parchment-page">
      <PageIntro
        eyebrow="Contact Heaven"
        title={<>A spice question? <span>We’re all ears.</span></>}
        description="Ask us about our spices, blends or where to find your next kitchen favourite."
      />
      <section className="content-section">
        <div className="content-inner contact-grid">
          <div>
            <h2 className="contact-heading">Let’s talk good food.</h2>
            <div className="contact-details">
              {contactDetails.map(({ label, value, icon: Icon }) => (
                <div key={label} className="contact-detail heritage-card">
                  <div className="contact-detail-icon"><Icon size={19} /></div>
                  <div>
                    <p className="contact-detail-label">{label}</p>
                    <p className="contact-detail-value">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
