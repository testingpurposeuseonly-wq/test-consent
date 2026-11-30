"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ApiTester() {
  const router = useRouter();
  const [message, setMessage] = useState("hello backend");
  const [output, setOutput] = useState<string>("Click a button to test a backend endpoint.");
  const [loading, setLoading] = useState(false);

  async function callHealth() {
    setLoading(true);
    try {
      const res = await fetch("/api/health");
      const data = await res.json();
      setOutput(JSON.stringify({ status: res.status, data }, null, 2));
    } catch (err) {
      setOutput(`Error: ${String(err)}`);
    } finally {
      setLoading(false);
    }
  }

  async function callEcho() {
    setLoading(true);
    try {
      const res = await fetch("/api/echo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      setOutput(JSON.stringify({ status: res.status, data }, null, 2));
    } catch (err) {
      setOutput(`Error: ${String(err)}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>Backend API &amp; Client Redirect Tester</h2>
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "0.75rem" }}>
        <button className="btn" onClick={callHealth} disabled={loading}>
          GET /api/health
        </button>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-label="Echo payload message"
          placeholder="Message for /api/echo"
        />
        <button className="btn" onClick={callEcho} disabled={loading}>
          POST /api/echo
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => router.push("/dashboard?from=client-router")}
        >
          Client Router Redirect
        </button>
      </div>
      <pre>{output}</pre>
    </div>
  );
}
