import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname.startsWith("/protected")) {
    const hasAuthCookie = request.cookies.get("test_auth")?.value === "1";
    const allowBypass = searchParams.get("allow") === "1";

    if (!hasAuthCookie && !allowBypass) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("from", "middleware");
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/protected/:path*"],
};
