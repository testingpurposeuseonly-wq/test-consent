import Link from "next/link";
import { SKILLMINE_PILLARS, SKILLMINE_PRODUCTS } from "@/lib/skillmine-data";
import SkillmineDashboardClient from "@/components/SkillmineDashboardClient";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ loggedOut?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">SM</div>
          <div>
            <div className="brand-title">Skillmine Console</div>
            <div className="brand-sub">Test &amp; Redirect Sandbox</div>
          </div>
        </div>

        <div className="nav-group">
          <div className="nav-label">Dashboard</div>
          <a className="nav-item active" href="#overview">
            <span>Overview</span>
            <span className="nav-badge">Live</span>
          </a>
          <a className="nav-item" href="#products">
            <span>Platforms</span>
            <span className="nav-badge">{SKILLMINE_PRODUCTS.length}</span>
          </a>
          <a className="nav-item" href="#pillars">
            <span>Service Pillars</span>
            <span className="nav-badge">{SKILLMINE_PILLARS.length}</span>
          </a>
          <a className="nav-item" href="#redirects">
            <span>Redirect Matrix</span>
            <span className="nav-badge">5</span>
          </a>
          <a className="nav-item" href="#api-console">
            <span>API Console</span>
          </a>
        </div>

        <div className="nav-group">
          <div className="nav-label">Test Routes</div>
          <Link className="nav-item" href="/dashboard">
            <span>/dashboard</span>
          </Link>
          <Link className="nav-item" href="/login">
            <span>/login (Auth SSO)</span>
          </Link>
          <a className="nav-item" href="/protected">
            <span>/protected (GRC)</span>
          </a>
          <a className="nav-item" href="/hop-1">
            <span>/hop-1 (Chain)</span>
          </a>
        </div>

        <div
          style={{
            marginTop: "auto",
            padding: "0.75rem",
            borderRadius: "10px",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            fontSize: "0.78rem",
            color: "var(--text-muted)",
          }}
        >
          <strong style={{ color: "var(--text)", display: "block", marginBottom: "0.2rem" }}>
            Skillmine Technology Consulting
          </strong>
          India · Middle East (KSA) · Global
          <div style={{ marginTop: "0.35rem" }}>
            <a href="https://skill-mine.com" target="_blank" rel="noreferrer">
              skill-mine.com &rarr;
            </a>
          </div>
        </div>
      </aside>

      <main className="main-area" id="overview">
        <div className="topbar">
          <div>
            <h1>Skillmine Operations &amp; Redirect Test Dashboard</h1>
            <p>
              Enterprise IT, Cloud, Cybersecurity &amp; AI sandbox modeled on Skillmine&apos;s
              platforms with Next.js backend APIs and redirect verification flows.
            </p>
          </div>
          <div className="pill">
            <span className="dot" />
            <span>SOC &amp; Imperum Telemetry Active</span>
          </div>
        </div>

        {params.loggedOut === "1" && (
          <div
            className="section-card"
            style={{ borderColor: "var(--success)", padding: "0.9rem 1.15rem" }}
          >
            Session cookie <code>test_auth</code> cleared via <code>POST /api/logout</code>{" "}
            redirect.
          </div>
        )}

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Proprietary Platforms</div>
            <div className="kpi-value">{SKILLMINE_PRODUCTS.length}</div>
            <div className="kpi-hint">Auth · COMPLYment · DataV · Imperum</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Core Service Pillars</div>
            <div className="kpi-value">{SKILLMINE_PILLARS.length}</div>
            <div className="kpi-hint">Cloud · Security · AI · SkillOps</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">COMPLYment Readiness</div>
            <div className="kpi-value">99.4%</div>
            <div className="kpi-hint">ISO 27001 · DPDP · HIPAA · GDPR</div>
          </div>
          <div className="kpi-card">
            <div className="kpi-label">Managed SOC Uptime</div>
            <div className="kpi-value">99.99%</div>
            <div className="kpi-hint">Zero Trust &amp; 24x7 NOC/SOC</div>
          </div>
        </div>

        <SkillmineDashboardClient products={SKILLMINE_PRODUCTS} pillars={SKILLMINE_PILLARS} />

        <section className="section-card" id="redirects">
          <div className="section-header">
            <div>
              <h2>Redirect &amp; Consent/Auth Test Matrix</h2>
              <p>Verify server-side, middleware, config, API, and multi-hop HTTP redirects.</p>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Mechanism</th>
                  <th>Source Path</th>
                  <th>Target</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Server Component</td>
                  <td><code>/go-dashboard</code></td>
                  <td><code>/dashboard?from=server-component</code></td>
                  <td><span className="tag">307</span></td>
                  <td><Link className="btn btn-secondary btn-sm" href="/go-dashboard">Test</Link></td>
                </tr>
                <tr>
                  <td>Next Config</td>
                  <td><code>/old-home</code></td>
                  <td><code>/dashboard?from=next-config</code></td>
                  <td><span className="tag">307</span></td>
                  <td><a className="btn btn-secondary btn-sm" href="/old-home">Test</a></td>
                </tr>
                <tr>
                  <td>Middleware Auth Gate</td>
                  <td><code>/protected</code></td>
                  <td><code>/login?from=middleware</code> (without cookie)</td>
                  <td><span className="tag">307</span></td>
                  <td>
                    <div style={{ display: "flex", gap: "0.4rem" }}>
                      <a className="btn btn-secondary btn-sm" href="/protected">Test Gate</a>
                      <a className="btn btn-secondary btn-sm" href="/protected?allow=1">Bypass (?allow=1)</a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td>Backend Route Handler</td>
                  <td><code>/api/redirect</code></td>
                  <td><code>/dashboard?from=api-302</code></td>
                  <td><span className="tag">302</span></td>
                  <td>
                    <a
                      className="btn btn-secondary btn-sm"
                      href="/api/redirect?to=/dashboard%3Ffrom%3Dapi-302&status=302"
                    >
                      Test 302
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>Multi-Hop Chain</td>
                  <td><code>/hop-1</code> &rarr; <code>/hop-2</code></td>
                  <td><code>/dashboard?from=multi-hop</code></td>
                  <td><span className="tag">307 &times; 2</span></td>
                  <td><a className="btn btn-secondary btn-sm" href="/hop-1">Test Chain</a></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
