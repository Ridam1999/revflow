import { InsightCard } from "@/components/dashboard/InsightCard";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardOverview } from "@/services/dashboard/mockDashboard";

export default function DashboardInsightsPage({
  searchParams,
}: {
  searchParams?: { branch?: string };
}) {
  const { insights, trends7d } = getDashboardOverview(searchParams?.branch);

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Insights"
        description="Read-only themes and trends (mock), designed to later plug into real data."
      />

      <InsightCard
        title="Themes"
        description="What customers mention most."
        items={[
          { label: "Top praise theme", value: insights.topPraiseTheme },
          { label: "Recurring complaint", value: insights.recurringComplaint },
          { label: "Sentiment trend", value: insights.sentimentTrend },
        ]}
      />

      <Card className="bg-background/60">
        <CardHeader>
          <CardTitle>Trend snapshot</CardTitle>
          <CardDescription>7-day scans & rating line items (mock).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {trends7d.map((p) => (
            <div
              key={p.date}
              className="flex items-center justify-between gap-3 rounded-lg border bg-background/60 px-3 py-2"
            >
              <div className="text-muted-foreground">{p.date}</div>
              <div className="flex items-center gap-4">
                <div className="tabular-nums font-medium">{p.scans} scans</div>
                <div className="tabular-nums font-medium">{p.avgRating.toFixed(1)}★</div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

