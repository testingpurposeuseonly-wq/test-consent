import Link from "next/link";
import ApiTester from "@/components/ApiTester";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ loggedOut?: string }>;
}) {
  const params = await searchParams;

  return (
    <main>
      <h1>Next.js Redirect &amp; Backend Test App</h1>
      <p>
        Basic frontend + backend API routes inside one Next.js App Router app with multiple
        redirection mechanisms for testing.
      </p>

      {params.loggedOut === "1" && (
        <div className="card" style={{ borderColor: "#22c55e" }}>
          Cleared <code>test_auth</code> cookie via <code>POST /api/logout</code> redirect.
        </div>
      )}

      <div className="card">
        <h2>Redirect Test Cases</h2>
        <ul className="grid" style={{ paddingLeft: "1.2rem", margin: 0 }}>
          <li>
            <strong>Server Component redirect:</strong>{" "}
            <Link href="/go-dashboard">/go-dashboard</Link> &rarr;{" "}
            <code>/dashboard?from=server-component</code>
          </li>
          <li>
            <strong>Config-level redirect (next.config.ts):</strong>{" "}
            <a href="/old-home">/old-home</a> &rarr; <code>/dashboard?from=next-config</code>
          </li>
          <li>
            <strong>Middleware auth redirect:</strong>{" "}
            <a href="/protected">/protected</a> &rarr; redirects to <code>/login</code> unless{" "}
            <code>test_auth=1</code> cookie is set (or try{" "}
            <a href="/protected?allow=1">/protected?allow=1</a>)
          </li>
          <li>
            <strong>Backend API redirect (Route Handler):</strong>{" "}
            <a href="/api/redirect?to=/dashboard%3Ffrom%3Dapi-302&status=302">
              /api/redirect?status=302
            </a>{" "}
            or{" "}
            <a href="/api/redirect?to=/dashboard%3Ffrom%3Dapi-307&status=307">
              /api/redirect?status=307
            </a>
          </li>
          <li>
            <strong>Multi-hop redirect chain:</strong>{" "}
            <a href="/hop-1">/hop-1</a> &rarr; <code>/hop-2</code> &rarr;{" "}
            <code>/dashboard?from=multi-hop</code>
          </li>
        </ul>
      </div>

      <div className="card">
        <h2>Pages</h2>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <Link className="btn btn-secondary" href="/dashboard">
            /dashboard
          </Link>
          <Link className="btn btn-secondary" href="/login">
            /login
          </Link>
          <a className="btn btn-secondary" href="/protected">
            /protected
          </a>
        </div>
      </div>

      <ApiTester />
    </main>
  );
}
