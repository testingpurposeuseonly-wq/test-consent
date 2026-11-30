import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { INDUSTRIES } from "@/lib/site-data";

export const metadata: Metadata = { title: "Industries" };

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Deep domain. <span className="grad-text">Real outcomes.</span>
          </>
        }
        text="We combine sector knowledge with engineering, security and AI to solve the problems that matter most in each industry."
        crumbs={[{ href: "/industries", label: "Industries" }]}
      />

      <section className="section">
        <div className="container card-grid">
          {INDUSTRIES.map((ind) => (
            <div key={ind.name} className="plain-card industry-detail">
              <div className="icon-badge">
                <Icon name={ind.icon} />
              </div>
              <h2>{ind.name}</h2>
              <span className="chip">{ind.tagline}</span>
              <p>{ind.text}</p>
            </div>
          ))}
        </div>
        <div className="container center mt-lg">
          <Link href="/contact" className="btn btn-primary btn-lg">
            Discuss your industry challenge <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
