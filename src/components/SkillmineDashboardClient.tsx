"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Product = {
  id: string;
  name: string;
  category: string;
  summary: string;
  status: string;
  latencyMs: number;
  redirectRoute: string;
};

type Pillar = {
  id: string;
  title: string;
  capabilities: string[];
};

export default function SkillmineDashboardClient({
  products,
  pillars,
}: {
  products: Product[];
  pillars: Pillar[];
}) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [echoMessage, setEchoMessage] = useState("skillmine-consent-check");
  const [redirectTarget, setRedirectTarget] = useState("/dashboard?from=custom-api-test");
  const [redirectStatus, setRedirectStatus] = useState("307");
  const [apiOutput, setApiOutput] = useState<string>(
    "Ready. Trigger a backend route (/api/health, /api/skillmine, or /api/echo) to inspect JSON output."
  );
  const [loading, setLoading] = useState(false);

  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const visibleProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  async function callEndpoint(label: string, url: string, init?: RequestInit) {
    setLoading(true);
    try {
      const res = await fetch(url, init);
      const data = await res.json();
      setApiOutput(JSON.stringify({ endpoint: label, status: res.status, data }, null, 2));
    } catch (err) {
      setApiOutput(`Error calling ${label}: ${String(err)}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <section className="section-card" id="products">
        <div className="section-header">
          <div>
            <h2>Skillmine Proprietary Platforms</h2>
            <p>
              Core enterprise products from{" "}
              <a href="https://skill-mine.com" target="_blank" rel="noreferrer">
                skill-mine.com
              </a>{" "}
              wired to live test routes &amp; redirects.
            </p>
          </div>
          <div className="tabs">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`tab-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="card-grid-3">
          {visibleProducts.map((product) => (
            <div key={product.id} className="subcard">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "0.5rem",
                  marginBottom: "0.55rem",
                }}
              >
                <span className="tag">{product.category}</span>
                <span className="tag tag-green">{product.status} · {product.latencyMs}ms</span>
              </div>
              <h3 style={{ margin: "0 0 0.35rem", fontSize: "1rem" }}>{product.name}</h3>
              <p style={{ margin: "0 0 0.85rem", fontSize: "0.84rem", color: "var(--text-muted)" }}>
                {product.summary}
              </p>
              <a className="btn btn-secondary btn-sm" href={product.redirectRoute}>
                Launch Route ({product.redirectRoute.split("?")[0]})
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="section-card" id="pillars">
        <div className="section-header">
          <div>
            <h2>Consulting &amp; Managed Service Pillars</h2>
            <p>Cloud Engineering, Cyber Security &amp; GRC, AI/Data, and Managed Skill Operations.</p>
          </div>
        </div>

        <div className="card-grid-2">
          {pillars.map((pillar) => (
            <div key={pillar.id} className="subcard">
              <h3 style={{ margin: "0 0 0.6rem", fontSize: "0.98rem" }}>{pillar.title}</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {pillar.capabilities.map((cap) => (
                  <span key={cap} className="tag">
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-card" id="api-console">
        <div className="section-header">
          <div>
            <h2>Backend API &amp; Dynamic Redirect Console</h2>
            <p>Test Next.js Route Handlers, custom HTTP redirect status codes, and client navigation.</p>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.55rem",
            marginBottom: "0.85rem",
          }}
        >
          <button
            type="button"
            className="btn btn-sm"
            disabled={loading}
            onClick={() => callEndpoint("GET /api/health", "/api/health")}
          >
            GET /api/health
          </button>
          <button
            type="button"
            className="btn btn-sm"
            disabled={loading}
            onClick={() => callEndpoint("GET /api/skillmine", "/api/skillmine")}
          >
            GET /api/skillmine
          </button>
          <input
            type="text"
            value={echoMessage}
            onChange={(e) => setEchoMessage(e.target.value)}
            aria-label="Echo payload"
            placeholder="Payload for /api/echo"
          />
          <button
            type="button"
            className="btn btn-sm"
            disabled={loading}
            onClick={() =>
              callEndpoint("POST /api/echo", "/api/echo", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: echoMessage, source: "skillmine-dashboard" }),
              })
            }
          >
            POST /api/echo
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => router.push("/dashboard?from=client-router")}
          >
            Client Router Redirect
          </button>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.55rem",
            alignItems: "center",
            marginBottom: "0.9rem",
            padding: "0.75rem",
            borderRadius: "10px",
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
          }}
        >
          <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>Custom API Redirect:</span>
          <input
            type="text"
            value={redirectTarget}
            onChange={(e) => setRedirectTarget(e.target.value)}
            aria-label="Redirect target path"
            style={{ minWidth: "240px" }}
          />
          <select
            value={redirectStatus}
            onChange={(e) => setRedirectStatus(e.target.value)}
            aria-label="Redirect HTTP status"
          >
            <option value="301">301 Moved Permanently</option>
            <option value="302">302 Found</option>
            <option value="303">303 See Other</option>
            <option value="307">307 Temporary Redirect</option>
            <option value="308">308 Permanent Redirect</option>
          </select>
          <a
            className="btn btn-secondary btn-sm"
            href={`/api/redirect?to=${encodeURIComponent(redirectTarget)}&status=${redirectStatus}`}
          >
            Trigger /api/redirect
          </a>
        </div>

        <pre>{apiOutput}</pre>
      </section>
    </>
  );
}
