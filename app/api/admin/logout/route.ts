import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { CMS_COOKIE_NAME } from "@/lib/cms-auth";

export async function POST(request: Request) {
  cookies().set({
    name: CMS_COOKIE_NAME,
    value: "",
    path: "/",
    expires: new Date(0)
  });

  return NextResponse.redirect(new URL("/admin/login", request.url));
}

