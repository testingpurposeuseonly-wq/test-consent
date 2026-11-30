import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "skillmine-test-dashboard-api",
    platform: "Imperum / Skillmine Auth Sandbox",
    timestamp: new Date().toISOString(),
  });
}
