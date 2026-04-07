import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { CMS_COOKIE_NAME, signSessionValue } from "@/lib/cms-auth";

export async function POST(request: Request) {
  const formData = await request.formData();
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");

  if (
    username !== process.env.CMS_USERNAME ||
    password !== process.env.CMS_PASSWORD ||
    !process.env.CMS_SESSION_SECRET
  ) {
    return NextResponse.redirect(new URL("/admin/login?error=invalid", request.url));
  }

  const cookieStore = cookies();
  const signedValue = await signSessionValue(process.env.CMS_SESSION_SECRET);

  cookieStore.set({
    name: CMS_COOKIE_NAME,
    value: signedValue,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });

  return NextResponse.redirect(new URL("/admin/dashboard", request.url));
}

