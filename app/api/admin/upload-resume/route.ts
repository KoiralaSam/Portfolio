import { promises as fs } from "fs";
import path from "path";

import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { CMS_COOKIE_NAME, verifySessionValue } from "@/lib/cms-auth";
import { readPortfolioContent, writePortfolioContent } from "@/lib/content-store";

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

  const formData = await request.formData();
  const file = formData.get("resume");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { success: false, error: "Resume file is required." },
      { status: 400 }
    );
  }

  if (file.type !== "application/pdf") {
    return NextResponse.json(
      { success: false, error: "Only PDF resumes are allowed." },
      { status: 400 }
    );
  }

  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json(
      { success: false, error: "Resume must be 5MB or smaller." },
      { status: 400 }
    );
  }

  const filePath = path.join(process.cwd(), "public", "resume.pdf");

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, Buffer.from(await file.arrayBuffer()));

  const content = await readPortfolioContent();
  const nextResumePath = "/resume.pdf";

  await writePortfolioContent({
    ...content,
    hero: {
      ...content.hero,
      resumeFile: nextResumePath
    }
  });

  return NextResponse.json({ success: true, file: nextResumePath });
}
