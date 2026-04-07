import { DashboardClient } from "@/components/admin/dashboard-client";
import { readPortfolioContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const content = await readPortfolioContent();

  return <DashboardClient initialContent={content} />;
}

