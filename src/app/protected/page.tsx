import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Protected Area", robots: { index: false } };

export default function ProtectedPage() {
  return (
    <section className="center-page">
      <div className="panel">
        <span className="chip success">Access granted</span>
        <h1>Protected area</h1>
        <p className="muted">
          You reached this page with the <code>test_auth=1</code> cookie or the{" "}
          <code>?allow=1</code> bypass.
        </p>

        <div className="actions">
          <form action="/api/logout" method="POST">
            <button type="submit" className="btn btn-primary">
              Sign out
            </button>
          </form>
          <Link className="btn btn-outline" href="/sandbox">
            Back to sandbox
          </Link>
        </div>
      </div>
    </section>
  );
}
