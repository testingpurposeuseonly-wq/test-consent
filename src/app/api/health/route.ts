import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "skillmine-website-api",
    platform: "Skillmine website",
    timestamp: new Date().toISOString(),
  });
}
