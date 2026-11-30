import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero center tall">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container">
        <span className="eyebrow">404</span>
        <h1>
          This page took a <span className="grad-text">different route.</span>
        </h1>
        <p className="lead">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="hero-actions center">
          <Link href="/" className="btn btn-primary btn-lg">
            Back to home
          </Link>
          <Link href="/contact" className="btn btn-outline-light btn-lg">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
