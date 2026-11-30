import Link from "next/link";

export default function ProtectedPage() {
  return (
    <main>
      <div className="card">
        <h1>Protected Page</h1>
        <p>
          Access granted! Either the <code>test_auth=1</code> cookie is present or{" "}
          <code>?allow=1</code> was passed.
        </p>
        <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
          <form action="/api/logout" method="POST">
            <button type="submit" className="btn">
              Logout &amp; Redirect Home
            </button>
          </form>
          <Link className="btn btn-secondary" href="/">
            Back Home
          </Link>
        </div>
      </div>
    </main>
  );
}
