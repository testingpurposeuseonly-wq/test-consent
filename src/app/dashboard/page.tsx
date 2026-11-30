import Link from "next/link";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="center-page">
      <div className="section-card">
        <div className="section-header">
          <div>
            <span className="tag tag-green" style={{ marginBottom: "0.5rem" }}>
              Redirect Destination Verified
            </span>
            <h1 style={{ margin: "0.25rem 0 0", fontSize: "1.45rem" }}>
              Skillmine Operations Console
            </h1>
            <p>Unified landing target for DataV, Imperum, and redirect test flows.</p>
          </div>
        </div>

        <div className="subcard" style={{ marginBottom: "1rem" }}>
          <div style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Detected Redirect Source (<code>?from</code>)
          </div>
          <div style={{ fontSize: "1.15rem", fontWeight: 600, marginTop: "0.25rem" }}>
            <code>{params.from ?? "direct navigation"}</code>
          </div>
        </div>

        <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
          <Link className="btn" href="/">
            Back to Skillmine Dashboard
          </Link>
          <a className="btn btn-secondary" href="/protected">
            Open Protected GRC Console
          </a>
          <Link className="btn btn-secondary" href="/login">
            Skillmine Auth SSO
          </Link>
        </div>
      </div>
    </main>
  );
}
