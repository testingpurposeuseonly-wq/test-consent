"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "newsletter", email }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => null) : null;
    if (res?.ok) {
      setState("done");
      setMessage("Thanks — you're subscribed.");
      setEmail("");
    } else {
      setState("error");
      setMessage(data?.error ?? "Something went wrong. Please try again.");
    }
  }

  return (
    <form className="newsletter" onSubmit={onSubmit}>
      <div className="newsletter-row">
        <input
          type="email"
          required
          placeholder="Your work email"
          aria-label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="btn btn-primary" disabled={state === "sending"}>
          {state === "sending" ? "…" : "Submit"}
        </button>
      </div>
      {message && <p className={`form-note ${state}`}>{message}</p>}
    </form>
  );
}
