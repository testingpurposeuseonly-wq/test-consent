import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Redirect Destination", robots: { index: false } };

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const params = await searchParams;

  return (
    <section className="center-page">
      <div className="panel">
        <span className="chip success">Redirect destination reached</span>
        <h1>Skillmine Dashboard</h1>
        <p className="muted">Landing target for the sandbox redirect flows.</p>

        <div className="kv">
          <span>Detected redirect source (?from)</span>
          <code>{params.from ?? "direct navigation"}</code>
        </div>

        <div className="actions">
          <Link className="btn btn-primary" href="/sandbox">
            Back to sandbox
          </Link>
          <a className="btn btn-outline" href="/protected">
            Protected page
          </a>
          <Link className="btn btn-outline" href="/">
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
