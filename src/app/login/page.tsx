import Link from "next/link";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; next?: string }>;
}) {
  const params = await searchParams;
  const nextPath = params.next || "/protected";

  return (
    <main>
      <div className="card">
        <h1>Test Login</h1>
        {params.from && (
          <p>
            Redirected here from: <code>{params.from}</code> (intended target:{" "}
            <code>{nextPath}</code>)
          </p>
        )}
        <p>
          Submitting this form hits <code>POST /api/login</code>, sets an{" "}
          <code>httpOnly</code> <code>test_auth=1</code> cookie, and redirects with HTTP 303.
        </p>
        <form action="/api/login" method="POST" style={{ display: "flex", gap: "0.75rem" }}>
          <input type="hidden" name="next" value={nextPath} />
          <button type="submit" className="btn">
            Sign in &amp; Redirect to {nextPath}
          </button>
          <Link className="btn btn-secondary" href="/">
            Back Home
          </Link>
        </form>
      </div>
    </main>
  );
}
