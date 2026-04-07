import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";

import "@/app/globals.css";
import { readPortfolioContent } from "@/lib/content-store";

export async function generateMetadata(): Promise<Metadata> {
  const content = await readPortfolioContent();

  return {
    metadataBase: new URL("https://samarpankoirala.tech"),
    title: content.meta.title,
    description: content.meta.description,
    openGraph: {
      title: content.meta.title,
      description: content.meta.description,
      images: [content.meta.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: content.meta.title,
      description: content.meta.description,
      images: [content.meta.ogImage],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
