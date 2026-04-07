import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { CMS_COOKIE_NAME, verifySessionValue } from "@/lib/cms-auth";

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (!pathname.startsWith("/admin") || pathname === "/admin/login") {
    return NextResponse.next();
  }

  const secret = process.env.CMS_SESSION_SECRET;

  if (!secret) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const cookieValue = request.cookies.get(CMS_COOKIE_NAME)?.value;
  const valid = await verifySessionValue(cookieValue, secret);

  if (!valid) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"]
};
