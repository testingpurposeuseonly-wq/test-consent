import type { Metadata } from "next";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { PRODUCTS } from "@/lib/site-data";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title={
          <>
            Platforms that operationalize <span className="grad-text">control and intelligence</span>
          </>
        }
        text="Skillmine builds and runs its own enterprise platforms for identity, compliance, analytics, learning and documents."
        crumbs={[{ href: "/products", label: "Products" }]}
      />

      <section className="section">
        <div className="container product-detail-list">
          {PRODUCTS.map((p) => (
            <article key={p.id} id={p.id} className="product-detail">
              <div className="icon-badge large">
                <Icon name={p.icon} size={34} />
              </div>
              <div>
                <span className="chip">{p.category}</span>
                <h2>{p.name}</h2>
                <p className="muted">{p.summary}</p>
              </div>
              <a href={p.url} target="_blank" rel="noreferrer" className="btn btn-outline">
                Visit site <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
