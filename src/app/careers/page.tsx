import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { SERVICES, VALUES } from "@/lib/site-data";

export const metadata: Metadata = { title: "Careers" };

const PERKS = [
  { title: "Grow with us", text: "Work on enterprise programmes and our own products from day one." },
  { title: "Learn continuously", text: "Certifications, mentoring and our freshmen finishing programmes." },
  { title: "Go global", text: "Teams across India, the Middle East, Europe, the US and APAC." },
  { title: "Driven by people", text: "A culture built on ownership, flexibility and integrity." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Grow with us. <span className="grad-text">Build what&apos;s next.</span>
          </>
        }
        text="Join 1,800+ professionals engineering, securing and running technology for leading enterprises worldwide."
        crumbs={[{ href: "/careers", label: "Careers" }]}
      >
        <div className="hero-actions">
          <Link href="/contact" className="btn btn-primary btn-lg">
            Submit your Resume <span aria-hidden="true">→</span>
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container card-grid four">
          {PERKS.map((p) => (
            <div key={p.title} className="plain-card">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-tint">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Teams</span>
            <h2>Where you could work</h2>
            <p className="muted">
              We hire across all of our practices — engineers, analysts, consultants and operators.
            </p>
          </div>
          <ul className="tick-list big">
            {SERVICES.map((s) => (
              <li key={s.slug}>{s.title}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container center">
          <span className="eyebrow">Life at Skillmine</span>
          <h2>Our values</h2>
          <div className="values-row">
            {VALUES.map((v) => (
              <span key={v} className="value-chip">
                {v}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
