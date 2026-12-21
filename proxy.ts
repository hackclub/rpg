import { NextRequest, NextResponse } from "next/server";

// rpg has ended, so the site is read-only apart from signing in
export function proxy(request: NextRequest) {
  if (request.method === "GET" || request.method === "HEAD" || request.nextUrl.pathname.startsWith("/api/auth/")) {
    return NextResponse.next();
  }
  return NextResponse.json({ error: "RPG has ended, so the site is read-only." }, { status: 403 });
}

export const config = {
  matcher: "/api/:path*",
};
