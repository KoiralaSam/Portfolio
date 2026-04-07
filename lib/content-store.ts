import { promises as fs } from "fs";
import path from "path";

import type { EditableSection, PortfolioContent } from "@/lib/types";

const contentFilePath = path.join(process.cwd(), "lib", "content.ts");

const sectionNames: EditableSection[] = [
  "hero",
  "about",
  "experience",
  "skills",
  "projects",
  "contact",
];

function buildContentSource(content: PortfolioContent) {
  const serialized = JSON.stringify(content, null, 2);
  return `import type { PortfolioContent } from "@/lib/types";

export const portfolioContent: PortfolioContent = /*__CONTENT_START__*/ ${serialized} /*__CONTENT_END__*/;

export default portfolioContent;
`;
}

export async function readPortfolioContent(): Promise<PortfolioContent> {
  const file = await fs.readFile(contentFilePath, "utf8");
  const match = file.match(
    /\/\*__CONTENT_START__\*\/\s*([\s\S]*?)\s*\/\*__CONTENT_END__\*\//,
  );

  if (!match) {
    throw new Error("Unable to read portfolio content.");
  }

  const source = match[1].trim().replace(/;$/, "");

  try {
    return JSON.parse(source) as PortfolioContent;
  } catch {
    return Function(`"use strict"; return (${source});`)() as PortfolioContent;
  }
}

export async function writePortfolioContent(content: PortfolioContent) {
  await fs.writeFile(contentFilePath, buildContentSource(content), "utf8");
}

export async function updatePortfolioSection(
  section: EditableSection,
  data: PortfolioContent[EditableSection],
) {
  if (!sectionNames.includes(section)) {
    throw new Error("Invalid content section.");
  }

  const content = await readPortfolioContent();
  const updated = {
    ...content,
    [section]: data,
  };

  await writePortfolioContent(updated);
  return updated;
}

export { contentFilePath };
