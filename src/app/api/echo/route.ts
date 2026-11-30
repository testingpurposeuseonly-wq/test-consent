import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    body = null;
  }

  return NextResponse.json({
    ok: true,
    received: body,
    method: request.method,
    timestamp: new Date().toISOString(),
  });
}
