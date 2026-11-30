import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const formData = await request.formData().catch(() => null);
  const nextParam = formData?.get("next");
  const rawNext = typeof nextParam === "string" ? nextParam : "/dashboard?from=api-login";
  const safeNext = rawNext.startsWith("/") && !rawNext.startsWith("//")
    ? rawNext
    : "/dashboard?from=api-login";

  const response = NextResponse.redirect(new URL(safeNext, request.url), {
    status: 303,
  });

  response.cookies.set("test_auth", "1", {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });

  return response;
}
