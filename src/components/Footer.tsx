import Image from "next/image";
import Link from "next/link";
import { OFFICES, PRODUCTS, SERVICES, SOCIAL } from "@/lib/site-data";
import CookieSettingsLink from "./CookieSettingsLink";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta">
          <div>
            <h2>Connect with us to know more</h2>
            <p>Let&apos;s build what your business needs next.</p>
          </div>
          <Link href="/contact" className="btn btn-primary">
            Talk to our Experts <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Image src="/skillmine-logo@2x.png" alt="Skillmine" width={160} height={32} />
            <p>Think Global. Build Local. Scale Digital.</p>
            <p className="muted small">
              {OFFICES.slice(0, 5)
                .map((o) => o.city)
                .join(" · ")}{" "}
              · London · New York
            </p>
            <div className="social">
              {SOCIAL.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer">
                  {s.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3>Services</h3>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Products</h3>
            <ul>
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <Link href={`/products#${p.id}`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3>Company</h3>
            <ul>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/industries">Industries</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div className="footer-news">
            <h3>Newsletter</h3>
            <p className="muted small">
              Subscribe to our monthly newsletters for exclusive writeups delivered straight to your
              inbox.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="footer-bottom">
          <span>©{new Date().getFullYear()} Skillmine. All rights reserved.</span>
          <div className="footer-legal">
            <Link href="/privacy-policy">Privacy policy</Link>
            <CookieSettingsLink />
            <Link href="/sandbox">Developer sandbox</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
