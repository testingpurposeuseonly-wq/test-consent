"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ApiTester() {
  const router = useRouter();
  const [message, setMessage] = useState("hello backend");
  const [output, setOutput] = useState<string>("Click a button to test a backend endpoint.");
  const [loading, setLoading] = useState(false);

  async function call(path: string, init?: RequestInit) {
    setLoading(true);
    try {
      const res = await fetch(path, init);
      const data = await res.json();
      setOutput(JSON.stringify({ status: res.status, data }, null, 2));
    } catch (err) {
      setOutput(`Error: ${String(err)}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="plain-card">
      <h2>Backend API &amp; client redirect tester</h2>
      <div className="actions" style={{ marginBottom: "1rem" }}>
        <button className="btn btn-primary btn-sm" onClick={() => call("/api/health")} disabled={loading}>
          GET /api/health
        </button>
        <button className="btn btn-primary btn-sm" onClick={() => call("/api/skillmine")} disabled={loading}>
          GET /api/skillmine
        </button>
        <input
          type="text"
          className="inline-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-label="Echo payload message"
          placeholder="Message for /api/echo"
        />
        <button
          className="btn btn-primary btn-sm"
          disabled={loading}
          onClick={() =>
            call("/api/echo", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ message }),
            })
          }
        >
          POST /api/echo
        </button>
        <button className="btn btn-outline btn-sm" onClick={() => router.push("/dashboard?from=client-router")}>
          Client router redirect
        </button>
      </div>
      <pre className="code-out">{output}</pre>
    </div>
  );
}
