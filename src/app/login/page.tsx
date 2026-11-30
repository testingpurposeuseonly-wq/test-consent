import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icon";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; next?: string }>;
}) {
  const params = await searchParams;
  const nextPath = params.next || "/protected";

  return (
    <section className="center-page">
      <div className="panel narrow">
        <div className="icon-badge">
          <Icon name="key" />
        </div>
        <h1>Sign in</h1>
        <p className="muted">Test sign-in powered by a session cookie.</p>

        {params.from && (
          <div className="kv">
            <span>Redirected from</span>
            <code>{params.from}</code>
            <span>Destination after sign-in</span>
            <code>{nextPath}</code>
          </div>
        )}

        <p className="small muted">
          Submitting calls <code>POST /api/login</code>, sets an <code>httpOnly</code>{" "}
          <code>test_auth=1</code> cookie and redirects with HTTP <code>303</code>.
        </p>

        <form action="/api/login" method="POST" className="actions">
          <input type="hidden" name="next" value={nextPath} />
          <button type="submit" className="btn btn-primary">
            Sign in &amp; continue
          </button>
          <Link className="btn btn-outline" href="/sandbox">
            Cancel
          </Link>
        </form>
      </div>
    </section>
  );
}
