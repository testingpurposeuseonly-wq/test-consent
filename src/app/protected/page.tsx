import Link from "next/link";

export default function ProtectedPage() {
  return (
    <main className="center-page">
      <div className="section-card">
        <span className="tag tag-green" style={{ marginBottom: "0.6rem" }}>
          Zero Trust Gate Passed
        </span>
        <h1 style={{ margin: "0.25rem 0 0.4rem", fontSize: "1.45rem" }}>
          COMPLYment &amp; Managed SOC Console
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Access granted via <code>test_auth=1</code> cookie or <code>?allow=1</code> bypass.
        </p>

        <div className="card-grid-2" style={{ margin: "1rem 0 1.25rem" }}>
          <div className="subcard">
            <div className="kpi-label">Active Frameworks</div>
            <div style={{ fontWeight: 600, marginTop: "0.25rem" }}>
              ISO 27001 · DPDP · HIPAA · GDPR
            </div>
          </div>
          <div className="subcard">
            <div className="kpi-label">SOC Posture</div>
            <div style={{ fontWeight: 600, marginTop: "0.25rem", color: "#86efac" }}>
              0 Critical Alerts · ZTNA Active
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "0.7rem", flexWrap: "wrap" }}>
          <form action="/api/logout" method="POST">
            <button type="submit" className="btn">
              Revoke Session &amp; Redirect Home
            </button>
          </form>
          <Link className="btn btn-secondary" href="/">
            Back to Skillmine Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
