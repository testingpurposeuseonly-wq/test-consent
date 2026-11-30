"use client";

import { useState } from "react";
import { CONTACT_TOPICS } from "@/lib/site-data";

type Status = "idle" | "sending" | "done" | "error";

export default function ContactForm({ defaultTopic }: { defaultTopic?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "enquiry", ...payload, consent: payload.consent === "on" }),
    }).catch(() => null);
    const data = res ? await res.json().catch(() => null) : null;
    if (res?.ok) {
      setStatus("done");
      setMessage(`Thank you${payload.name ? `, ${payload.name}` : ""}. Our experts will get back to you shortly. Reference: ${data?.reference}`);
      form.reset();
    } else {
      setStatus("error");
      setMessage(data?.error ?? "We couldn't send your message. Please try again.");
    }
  }

  if (status === "done") {
    return (
      <div className="form-success">
        <div className="success-mark" aria-hidden="true">✓</div>
        <h3>Message received</h3>
        <p>{message}</p>
        <button className="btn btn-outline" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
      <div className="field-row">
        <label>
          Full name*
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Work email*
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <div className="field-row">
        <label>
          Company
          <input name="company" autoComplete="organization" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      <label>
        I&apos;m interested in*
        <select name="topic" required defaultValue={defaultTopic ?? ""}>
          <option value="" disabled>
            Select a topic
          </option>
          {CONTACT_TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label>
        How can we help?*
        <textarea name="message" rows={5} required minLength={10} />
      </label>
      <label className="check">
        <input type="checkbox" name="consent" required />
        <span>I accept the terms of service &amp; privacy policy.</span>
      </label>
      {status === "error" && <p className="form-note error">{message}</p>}
      <button className="btn btn-primary btn-lg" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Submit"}
      </button>
    </form>
  );
}
