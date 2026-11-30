"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export const CONSENT_COOKIE = "sm_consent";
export const OPEN_EVENT = "sm:open-cookie-settings";

type Consent = { essential: true; marketing: boolean; updatedAt: string };

function readConsent(): Consent | null {
  const raw = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${CONSENT_COOKIE}=`))
    ?.slice(CONSENT_COOKIE.length + 1);
  if (!raw) return null;
  try {
    return JSON.parse(decodeURIComponent(raw)) as Consent;
  } catch {
    return null;
  }
}

function writeConsent(marketing: boolean) {
  const value: Consent = { essential: true, marketing, updatedAt: new Date().toISOString() };
  const maxAge = 60 * 60 * 24 * 180; // 180 days
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(value))}; path=/; max-age=${maxAge}; samesite=lax`;
  window.dispatchEvent(new CustomEvent("sm:consent-changed", { detail: value }));
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const existing = readConsent();
    if (!existing) setVisible(true);
    else setMarketing(existing.marketing);

    const open = () => {
      setMarketing(readConsent()?.marketing ?? false);
      setShowPrefs(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  if (!visible) return null;

  const decide = (value: boolean) => {
    writeConsent(value);
    setMarketing(value);
    setVisible(false);
    setShowPrefs(false);
  };

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookie consent">
      <div className="cookie-body">
        <h3>We value your privacy</h3>
        <p>
          We use essential cookies to make this site work, and — with your permission — marketing
          cookies to understand how you use it. Read our{" "}
          <Link href="/privacy-policy">privacy policy</Link>.
        </p>

        {showPrefs && (
          <div className="cookie-prefs">
            <label className="toggle-row">
              <span>
                <strong>Essential</strong>
                <small>Required for the site to function. Always on.</small>
              </span>
              <input type="checkbox" checked disabled />
            </label>
            <label className="toggle-row">
              <span>
                <strong>Marketing</strong>
                <small>Helps us measure campaigns and improve content.</small>
              </span>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
              />
            </label>
          </div>
        )}
      </div>

      <div className="cookie-actions">
        {showPrefs ? (
          <button className="btn btn-ghost" onClick={() => decide(marketing)}>
            Save preferences
          </button>
        ) : (
          <button className="btn btn-ghost" onClick={() => setShowPrefs(true)}>
            Customize
          </button>
        )}
        <button className="btn btn-outline" onClick={() => decide(false)}>
          Reject All
        </button>
        <button className="btn btn-primary" onClick={() => decide(true)}>
          Accept All
        </button>
      </div>
    </div>
  );
}
