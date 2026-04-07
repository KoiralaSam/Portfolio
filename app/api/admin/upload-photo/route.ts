import { promises as fs } from "fs";
import path from "path";

import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { CMS_COOKIE_NAME, verifySessionValue } from "@/lib/cms-auth";
import { readPortfolioContent, writePortfolioContent } from "@/lib/content-store";

const allowedTypes = new Set(["image/jpeg", "image/png"]);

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
  const file = formData.get("photo");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { success: false, error: "Photo file is required." },
      { status: 400 }
    );
  }

  if (!allowedTypes.has(file.type)) {
    return NextResponse.json(
      { success: false, error: "Only JPG and PNG files are allowed." },
      { status: 400 }
    );
  }

  if (file.size > 2 * 1024 * 1024) {
    return NextResponse.json(
      { success: false, error: "Photo must be 2MB or smaller." },
      { status: 400 }
    );
  }

  const extension = file.type === "image/png" ? "png" : "jpg";
  const filePath = path.join(process.cwd(), "public", `photo.${extension}`);

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, Buffer.from(await file.arrayBuffer()));

  const content = await readPortfolioContent();
  const nextImagePath = `/photo.${extension}`;

  await writePortfolioContent({
    ...content,
    meta: {
      ...content.meta,
      ogImage: nextImagePath
    },
    hero: {
      ...content.hero,
      image: nextImagePath
    }
  });

  return NextResponse.json({ success: true, image: nextImagePath });
}

