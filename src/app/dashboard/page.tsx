import { InsightCard } from "@/components/dashboard/InsightCard";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardOverview } from "@/services/dashboard/mockDashboard";

export default function DashboardPage({
  searchParams,
}: {
  searchParams?: { branch?: string };
}) {
  return <DashboardOverviewPage searchParams={searchParams} />;
}

function formatPercent(v: number) {
  return `${Math.round(v * 100)}%`;
}

function DashboardOverviewPage({ searchParams }: { searchParams?: { branch?: string } }) {
  const overview = getDashboardOverview(searchParams?.branch);
  const { metrics, trends7d, insights } = overview;

  const latest = trends7d[trends7d.length - 1];

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Overview"
        description="Key performance indicators and trends for the selected branch."
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label="QR scans" value={metrics.scans.toLocaleString()} hint="Last 30 days" />
        <KpiCard label="Redirects" value={metrics.redirects.toLocaleString()} hint="To Google" />
        <KpiCard label="Completion rate" value={formatPercent(metrics.completionRate)} hint="Draft → copy/open" />
        <KpiCard label="Avg rating" value={metrics.avgRating.toFixed(1)} hint="From sessions" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="bg-background/60">
          <CardHeader>
            <CardTitle>Last 7 days</CardTitle>
            <CardDescription>Daily scans and average rating (mock).</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex items-center justify-between rounded-lg border bg-background/60 px-3 py-2">
              <div className="text-muted-foreground">Today</div>
              <div className="flex items-center gap-4">
                <div className="tabular-nums font-medium">{latest?.scans ?? 0} scans</div>
                <div className="tabular-nums font-medium">{(latest?.avgRating ?? 0).toFixed(1)}★</div>
              </div>
            </div>
            {trends7d.map((p) => (
              <div key={p.date} className="flex items-center justify-between px-1">
                <div className="text-muted-foreground">{p.date.slice(5)}</div>
                <div className="flex items-center gap-4">
                  <div className="tabular-nums">{p.scans}</div>
                  <div className="tabular-nums">{p.avgRating.toFixed(1)}★</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-background/60">
          <CardHeader>
            <CardTitle>Rating distribution</CardTitle>
            <CardDescription>Sessions by star rating (mock).</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {([5, 4, 3, 2, 1] as const).map((k) => (
                <div key={k} className="flex items-center justify-between rounded-lg border bg-background/60 px-3 py-2">
                  <div className="text-muted-foreground">{k}★</div>
                  <div className="tabular-nums font-medium">{metrics.ratingDist[k]}</div>
                </div>
              ))}
          </CardContent>
        </Card>
      </div>

      <InsightCard
        title="AI insights"
        description="Stylish placeholders for themes and sentiment."
        items={[
          { label: "Top praise theme", value: insights.topPraiseTheme },
          { label: "Recurring complaint", value: insights.recurringComplaint },
          { label: "Sentiment trend", value: insights.sentimentTrend },
        ]}
      />
    </div>
  );
}

