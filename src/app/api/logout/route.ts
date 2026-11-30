import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/sandbox?loggedOut=1", request.url), {
    status: 303,
  });

  response.cookies.delete("test_auth");
  return response;
}
