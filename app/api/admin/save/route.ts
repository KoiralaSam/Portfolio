import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { CMS_COOKIE_NAME, verifySessionValue } from "@/lib/cms-auth";
import { updatePortfolioSection } from "@/lib/content-store";
import type { EditableSection, PortfolioContent } from "@/lib/types";

function isValidSection(value: string): value is EditableSection {
  return ["hero", "about", "experience", "skills", "projects", "contact"].includes(value);
}

export async function POST(request: Request) {
  if (!process.env.CMS_SESSION_SECRET) {
    return NextResponse.json(
      { success: false, error: "CMS session secret is missing." },
      { status: 500 }
    );
  }

  const cookieValue = cookies().get(CMS_COOKIE_NAME)?.value;
  const valid = await verifySessionValue(cookieValue, process.env.CMS_SESSION_SECRET);

  if (!valid) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    section?: string;
    data?: unknown;
  };

  if (!body.section || !isValidSection(body.section) || typeof body.data === "undefined") {
    return NextResponse.json(
      { success: false, error: "Invalid payload." },
      { status: 400 }
    );
  }

  try {
    await updatePortfolioSection(
      body.section,
      body.data as PortfolioContent[EditableSection]
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unable to save changes."
      },
      { status: 500 }
    );
  }
}

