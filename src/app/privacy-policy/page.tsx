import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CookieSettingsLink from "@/components/CookieSettingsLink";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        text="How this website uses cookies and the information you share with us."
        crumbs={[{ href: "/privacy-policy", label: "Privacy policy" }]}
      />
      <section className="section">
        <div className="container prose">
          <p className="note">
            This is placeholder text for a demo website. Replace it with the approved policy before
            going live.
          </p>
          <h2>Cookies</h2>
          <p>
            <strong>Essential cookies</strong> keep the site working — for example, remembering
            your cookie choice (<code>sm_consent</code>). They are always on.
          </p>
          <p>
            <strong>Marketing cookies</strong> help us measure campaigns and improve content. They
            are only set if you allow them.
          </p>
          <p>
            You can change your choice at any time: <CookieSettingsLink />.
          </p>
          <h2>Contact and newsletter forms</h2>
          <p>
            When you submit a form we use your details only to respond to your enquiry or send you
            the newsletter you asked for.
          </p>
        </div>
      </section>
    </>
  );
}
