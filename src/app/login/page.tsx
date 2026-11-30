import Link from "next/link";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; next?: string }>;
}) {
  const params = await searchParams;
  const nextPath = params.next || "/protected";

  return (
    <main className="center-page">
      <div className="section-card">
        <div className="brand" style={{ marginBottom: "1rem" }}>
          <div className="brand-mark">SM</div>
          <div>
            <div className="brand-title">Skillmine Auth (SSO / MFA Sandbox)</div>
            <div className="brand-sub">Centralized Identity &amp; Access Gate</div>
          </div>
        </div>

        {params.from && (
          <div className="subcard" style={{ marginBottom: "1rem" }}>
            Redirected from <code>{params.from}</code> &middot; Intended destination:{" "}
            <code>{nextPath}</code>
          </div>
        )}

        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Submitting signs into the test session via <code>POST /api/login</code>, sets an{" "}
          <code>httpOnly</code> <code>test_auth=1</code> cookie, and redirects with HTTP{" "}
          <code>303</code>.
        </p>

        <form action="/api/login" method="POST" style={{ display: "flex", gap: "0.7rem", flexWrap: "wrap" }}>
          <input type="hidden" name="next" value={nextPath} />
          <button type="submit" className="btn">
            Authenticate &amp; Redirect to {nextPath}
          </button>
          <Link className="btn btn-secondary" href="/">
            Back to Dashboard
          </Link>
        </form>
      </div>
    </main>
  );
}
