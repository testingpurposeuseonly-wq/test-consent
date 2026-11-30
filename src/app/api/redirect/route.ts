import { NextRequest, NextResponse } from "next/server";

const ALLOWED_STATUSES = new Set([301, 302, 303, 307, 308]);

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawTarget = searchParams.get("to") || "/dashboard?from=api-redirect";
  // Restrict relative targets to prevent open redirects in tests unless explicitly internal.
  const targetPath = rawTarget.startsWith("/") && !rawTarget.startsWith("//")
    ? rawTarget
    : "/dashboard?from=api-redirect-fallback";

  const requestedStatus = Number(searchParams.get("status") || "307");
  const status = ALLOWED_STATUSES.has(requestedStatus) ? requestedStatus : 307;

  return NextResponse.redirect(new URL(targetPath, request.url), { status });
}
