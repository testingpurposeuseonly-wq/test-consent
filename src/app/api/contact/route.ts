import { NextRequest, NextResponse } from "next/server";
import { CONTACT_TOPICS } from "@/lib/site-data";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function str(value: unknown, max = 2000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });

  const kind = body.kind === "newsletter" ? "newsletter" : "enquiry";
  const email = str(body.email, 200);
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });
  }

  if (kind === "enquiry") {
    const name = str(body.name, 120);
    const topic = str(body.topic, 120);
    const message = str(body.message);
    if (!name) return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 422 });
    if (!CONTACT_TOPICS.includes(topic))
      return NextResponse.json({ ok: false, error: "Please choose a topic." }, { status: 422 });
    if (message.length < 10)
      return NextResponse.json({ ok: false, error: "Please tell us a little more (10+ characters)." }, { status: 422 });
    if (body.consent !== true)
      return NextResponse.json({ ok: false, error: "Please accept the terms and privacy policy." }, { status: 422 });
  }

  const reference = `SM-${Date.now().toString(36).toUpperCase()}`;
  // No mail/CRM integration yet: log the submission server-side (without the message body).
  console.info(`[contact] ${kind} ${reference} received`);

  return NextResponse.json({ ok: true, kind, reference, receivedAt: new Date().toISOString() });
}
