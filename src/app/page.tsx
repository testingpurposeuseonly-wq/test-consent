import Link from "next/link";
import Icon from "@/components/Icon";
import {
  CLIENTS,
  INDUSTRIES,
  OFFICES,
  PILLARS,
  PRODUCTS,
  SERVICES,
  STATS,
  WHY_US,
} from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">Technology Consulting · Products · Managed Services</span>
            <h1>
              Accelerating Your <span className="grad-text">Digital Evolution</span>
            </h1>
            <p className="lead">
              Think Global. Build Local. Scale Digital. We help enterprises modernize, secure and
              scale — with engineering, cyber security, AI, cloud and the people to run it all.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-primary btn-lg">
                Talk to our Experts <span aria-hidden="true">→</span>
              </Link>
              <Link href="/services" className="btn btn-outline-light btn-lg">
                Explore Services
              </Link>
            </div>
          </div>

          <div className="hero-orbit" aria-hidden="true">
            <div className="orbit-ring ring-1" />
            <div className="orbit-ring ring-2" />
            <div className="orbit-core">
              <span>SM</span>
            </div>
            {SERVICES.map((s, i) => (
              <div key={s.slug} className="orbit-node" style={{ "--i": i } as React.CSSProperties}>
                <Icon name={s.icon} size={22} />
                <span>{s.title}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="container">
          <div className="stats-bar">
            {STATS.map((s) => (
              <div key={s.label} className="stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Why it works</span>
            <h2>
              Empowerment, Engineered <span className="grad-text">For Excellence</span>
            </h2>
          </div>
          <div className="pillar-grid">
            {PILLARS.map((p) => (
              <div key={p.title} className="pillar">
                <div className="icon-badge">
                  <Icon name={p.icon} />
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-head split">
            <div>
              <span className="eyebrow">What we do</span>
              <h2>Our Services</h2>
            </div>
            <p>
              Six practices, one accountable partner — from strategy and engineering to 24×7
              operations.
            </p>
          </div>
          <div className="card-grid">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="service-card">
                <div className="icon-badge">
                  <Icon name={s.icon} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <ul>
                  {s.offerings.slice(0, 4).map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                </ul>
                <span className="card-link">
                  Learn more <span aria-hidden="true">→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="section section-dark">
        <div className="hero-glow subtle" aria-hidden="true" />
        <div className="container">
          <div className="section-head split">
            <div>
              <span className="eyebrow">Our platforms</span>
              <h2>
                Platforms That Operationalize{" "}
                <span className="grad-text">Control And Intelligence</span>
              </h2>
            </div>
            <Link href="/products" className="btn btn-outline-light">
              View all products
            </Link>
          </div>
          <div className="product-grid">
            {PRODUCTS.map((p) => (
              <Link key={p.id} href={`/products#${p.id}`} className="product-card">
                <div className="product-top">
                  <div className="icon-badge dark">
                    <Icon name={p.icon} />
                  </div>
                  <span className="chip">{p.category}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section">
        <div className="container">
          <div className="section-head split">
            <div>
              <span className="eyebrow">Industries</span>
              <h2>Built for the sectors that run the world</h2>
            </div>
            <Link href="/industries" className="btn btn-outline">
              Explore industries
            </Link>
          </div>
          <div className="industry-grid">
            {INDUSTRIES.map((ind) => (
              <div key={ind.name} className="industry-card">
                <Icon name={ind.icon} size={28} />
                <div>
                  <h3>{ind.name}</h3>
                  <p>{ind.tagline}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section section-tint">
        <div className="container why-grid">
          <div>
            <span className="eyebrow">Why Skillmine</span>
            <h2>Why businesses choose Skillmine</h2>
            <p className="muted">
              A proud participant in the Make-in-India initiative, Skillmine combines a global team
              of 1,800+ professionals with its own enterprise platforms.
            </p>
            <Link href="/about" className="btn btn-primary">
              About Skillmine
            </Link>
          </div>
          <div className="why-list">
            {WHY_US.map((w, i) => (
              <div key={w.title} className="why-item">
                <span className="why-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="clients">
        <div className="container">
          <p className="clients-label">Trusted by leading enterprises</p>
          <div className="client-row">
            {CLIENTS.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Global presence */}
      <section className="section">
        <div className="container">
          <div className="section-head center">
            <span className="eyebrow">Global presence</span>
            <h2>
              Think Global. <span className="grad-text">Build Local.</span>
            </h2>
            <p>India · Middle East · Europe · North America · APAC</p>
          </div>
          <div className="office-strip">
            {OFFICES.slice(0, 7).map((o) => (
              <div key={o.city} className="office-pill">
                <strong>{o.city}</strong>
                <span>{o.country}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
