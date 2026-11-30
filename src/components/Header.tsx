"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PRODUCTS, SERVICES } from "@/lib/site-data";

const LINKS = [
  { href: "/about", label: "Who we are" },
  { href: "/services", label: "Services", menu: "services" as const },
  { href: "/products", label: "Products", menu: "products" as const },
  { href: "/industries", label: "Industries" },
  { href: "/careers", label: "Careers" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}${open ? " menu-open" : ""}`}>
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label="Skillmine home">
          <Image src="/skillmine-logo@2x.png" alt="Skillmine" width={170} height={34} priority />
        </Link>

        <nav className="main-nav" aria-label="Main">
          {LINKS.map((link) => (
            <div key={link.href} className={`nav-entry${link.menu ? " has-menu" : ""}`}>
              <Link href={link.href} className={`nav-link${isActive(link.href) ? " active" : ""}`}>
                {link.label}
                {link.menu && <span className="caret" aria-hidden="true" />}
              </Link>
              {link.menu === "services" && (
                <div className="dropdown dropdown-wide">
                  {SERVICES.map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} className="dropdown-item">
                      <strong>{s.title}</strong>
                      <span>{s.short}</span>
                    </Link>
                  ))}
                </div>
              )}
              {link.menu === "products" && (
                <div className="dropdown">
                  {PRODUCTS.map((p) => (
                    <Link key={p.id} href={`/products#${p.id}`} className="dropdown-item">
                      <strong>{p.name}</strong>
                      <span>{p.category}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/contact" className="btn btn-primary nav-cta">
            Contact us
          </Link>
        </nav>

        <button
          className="burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
