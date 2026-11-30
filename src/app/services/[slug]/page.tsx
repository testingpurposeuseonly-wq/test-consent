import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import { CONTACT_TOPICS, SERVICES, getService } from "@/lib/site-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  return service ? { title: service.title, description: service.description } : {};
}

const TOPIC_FOR: Record<string, string> = {
  "digital-transformation": CONTACT_TOPICS[0],
  "ai-and-data": CONTACT_TOPICS[1],
  "cyber-security": CONTACT_TOPICS[2],
  "cloud-engineering": CONTACT_TOPICS[3],
  "it-infrastructure": CONTACT_TOPICS[3],
  "managed-skill-operations": CONTACT_TOPICS[4],
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero
        eyebrow={service.title}
        title={service.tagline}
        text={service.description}
        crumbs={[
          { href: "/services", label: "Services" },
          { href: `/services/${slug}`, label: service.title },
        ]}
      >
        <div className="hero-actions">
          <a href="#enquire" className="btn btn-primary btn-lg">
            Talk to our Experts <span aria-hidden="true">→</span>
          </a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Capabilities</span>
            <h2>What we deliver</h2>
          </div>
          <div className="card-grid">
            {service.offerings.map((o) => (
              <div key={o} className="plain-card capability">
                <div className="icon-badge small">
                  <Icon name={service.icon} size={20} />
                </div>
                <h3>{o}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" id="enquire">
        <div className="container two-col">
          <div>
            <span className="eyebrow">Get started</span>
            <h2>Let&apos;s talk about {service.title.toLowerCase()}</h2>
            <p className="muted">
              Tell us where you are today and where you want to be. A specialist will get back to
              you with next steps.
            </p>
            <h3 className="mt">Other services</h3>
            <ul className="link-list">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/services/${o.slug}`}>{o.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="form-card">
            <ContactForm defaultTopic={TOPIC_FOR[slug]} />
          </div>
        </div>
      </section>
    </>
  );
}
