import Link from "next/link";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const params = await searchParams;

  return (
    <main>
      <div className="card">
        <h1>Dashboard</h1>
        <p>You landed on the dashboard target page.</p>
        <p>
          Redirect source (<code>?from</code>):{" "}
          <code>{params.from ?? "direct navigation"}</code>
        </p>
        <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
          <Link className="btn btn-secondary" href="/">
            Back to Home
          </Link>
          <a className="btn btn-secondary" href="/protected">
            Visit /protected
          </a>
        </div>
      </div>
    </main>
  );
}
