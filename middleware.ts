import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CMS_COOKIE_NAME = "cms_session";
const SESSION_VALUE = "authenticated";

function base64UrlDecode(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function importKey(secret: string) {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"]
  );
}

async function verifySessionValue(
  cookieValue: string | undefined,
  secret: string
) {
  if (!cookieValue) {
    return false;
  }

  const [value, signature] = cookieValue.split(".");

  if (value !== SESSION_VALUE || !signature) {
    return false;
  }

  const key = await importKey(secret);
  return crypto.subtle.verify(
    "HMAC",
    key,
    base64UrlDecode(signature),
    new TextEncoder().encode(value)
  );
}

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
