import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { SERVICES } from "@/lib/site-data";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title={
          <>
            Services that <span className="grad-text">move the needle</span>
          </>
        }
        text="Six integrated practices covering how you build, secure, run and staff your technology — delivered by one accountable partner."
        crumbs={[{ href: "/services", label: "Services" }]}
      />

      <section className="section">
        <div className="container service-list">
          {SERVICES.map((s, i) => (
            <article key={s.slug} className={`service-row${i % 2 ? " reverse" : ""}`}>
              <div className="service-row-visual">
                <Icon name={s.icon} size={64} />
                <span className="row-num">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div>
                <h2>{s.title}</h2>
                <p className="muted">{s.description}</p>
                <ul className="tick-list">
                  {s.offerings.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="btn btn-outline">
                  Explore {s.title} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
