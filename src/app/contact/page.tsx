import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { OFFICES, SOCIAL } from "@/lib/site-data";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={
          <>
            Let&apos;s build what your business <span className="grad-text">needs next.</span>
          </>
        }
        text="Connect with our experts to explore solutions across cloud, security, AI and more."
        crumbs={[{ href: "/contact", label: "Contact Us" }]}
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="form-card">
            <h2>Send us a message</h2>
            <ContactForm />
          </div>

          <aside className="contact-side">
            <div className="plain-card">
              <h3>Head office</h3>
              <p>{OFFICES[0].address}</p>
            </div>
            <div className="plain-card">
              <h3>Follow us</h3>
              <div className="social dark">
                {SOCIAL.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our offices</span>
            <h2>Find us around the world</h2>
          </div>
          <div className="card-grid four">
            {OFFICES.map((o) => (
              <div key={o.city} className="office-card">
                <h3>{o.city}</h3>
                <span className="chip">{o.country}</span>
                <p>{o.address}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
