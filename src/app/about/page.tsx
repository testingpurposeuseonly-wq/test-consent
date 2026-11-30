import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { OFFICES, STATS, VALUES, WHY_US } from "@/lib/site-data";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we are"
        title={
          <>
            Build with clarity. <span className="grad-text">Operate with confidence.</span>
          </>
        }
        text="Skillmine is a technology consulting, products and managed services company helping enterprises across India, the Middle East, Europe, North America and APAC accelerate their digital evolution."
        crumbs={[{ href: "/about", label: "About Us" }]}
      />

      <section className="section">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Our story</span>
            <h2>Made in India. Delivered worldwide.</h2>
            <p>
              Skillmine is a proud participant in the &lsquo;Make-in-India&rsquo; initiative. We
              build our own enterprise platforms — for identity, compliance, analytics, learning and
              documents — and we bring the same product discipline to every client engagement.
            </p>
            <p>
              Our global team of 1,800+ skilled professionals operates across Mumbai, Bangalore,
              Delhi, Hyderabad, Riyadh, APAC, North America and Europe.
            </p>
          </div>
          <div className="stat-cards">
            {STATS.map((s) => (
              <div key={s.label} className="stat-card">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Why Skillmine</span>
            <h2>Why businesses choose us</h2>
          </div>
          <div className="card-grid four">
            {WHY_US.map((w) => (
              <div key={w.title} className="plain-card">
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Our values</span>
            <h2>What we stand for</h2>
          </div>
          <div className="values-row">
            {VALUES.map((v) => (
              <span key={v} className="value-chip">
                {v}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-head split">
            <div>
              <span className="eyebrow">Our offices</span>
              <h2>Where to find us</h2>
            </div>
            <Link href="/contact" className="btn btn-primary">
              Contact us
            </Link>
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
