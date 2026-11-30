import type { Metadata } from "next";
import Link from "next/link";
import ApiTester from "@/components/ApiTester";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = { title: "Developer Sandbox", robots: { index: false } };

const CASES = [
  {
    mechanism: "Server Component",
    source: "/go-dashboard",
    target: "/dashboard?from=server-component",
    status: "307",
    links: [{ href: "/go-dashboard", label: "Test" }],
  },
  {
    mechanism: "next.config redirect",
    source: "/old-home",
    target: "/dashboard?from=next-config",
    status: "307",
    links: [{ href: "/old-home", label: "Test" }],
  },
  {
    mechanism: "Middleware auth gate",
    source: "/protected",
    target: "/login?from=middleware (without cookie)",
    status: "307",
    links: [
      { href: "/protected", label: "Test gate" },
      { href: "/protected?allow=1", label: "Bypass" },
    ],
  },
  {
    mechanism: "Route Handler",
    source: "/api/redirect",
    target: "/dashboard?from=api-302 | api-307",
    status: "302 / 307",
    links: [
      { href: "/api/redirect?to=/dashboard%3Ffrom%3Dapi-302&status=302", label: "302" },
      { href: "/api/redirect?to=/dashboard%3Ffrom%3Dapi-307&status=307", label: "307" },
    ],
  },
  {
    mechanism: "Multi-hop chain",
    source: "/hop-1 → /hop-2",
    target: "/dashboard?from=multi-hop",
    status: "307 × 2",
    links: [{ href: "/hop-1", label: "Test chain" }],
  },
];

export default async function SandboxPage({
  searchParams,
}: {
  searchParams: Promise<{ loggedOut?: string }>;
}) {
  const { loggedOut } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Developer sandbox"
        title="Redirect, auth & consent test routes"
        text="Internal test flows used to verify server, middleware, config, API and multi-hop redirects, plus the login cookie gate."
        crumbs={[{ href: "/sandbox", label: "Sandbox" }]}
      />

      <section className="section">
        <div className="container stack">
          {loggedOut === "1" && (
            <div className="alert success">
              Session cookie <code>test_auth</code> cleared via <code>POST /api/logout</code>.
            </div>
          )}

          <div className="plain-card">
            <h2>Redirect test matrix</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Mechanism</th>
                    <th>Source</th>
                    <th>Target</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {CASES.map((c) => (
                    <tr key={c.mechanism}>
                      <td>{c.mechanism}</td>
                      <td>
                        <code>{c.source}</code>
                      </td>
                      <td>
                        <code>{c.target}</code>
                      </td>
                      <td>
                        <span className="chip">{c.status}</span>
                      </td>
                      <td className="actions">
                        {c.links.map((l) => (
                          // Plain <a> so the browser performs a real navigation (not client routing).
                          <a key={l.href} href={l.href} className="btn btn-outline btn-sm">
                            {l.label}
                          </a>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="plain-card">
            <h2>Pages</h2>
            <div className="actions">
              <Link className="btn btn-outline btn-sm" href="/dashboard">
                /dashboard
              </Link>
              <Link className="btn btn-outline btn-sm" href="/login">
                /login
              </Link>
              <a className="btn btn-outline btn-sm" href="/protected">
                /protected
              </a>
              <a className="btn btn-outline btn-sm" href="/api/skillmine" target="_blank" rel="noreferrer">
                /api/skillmine
              </a>
            </div>
          </div>

          <ApiTester />
        </div>
      </section>
    </>
  );
}
