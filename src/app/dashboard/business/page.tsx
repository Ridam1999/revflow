import Link from "next/link";

import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardBranches, getDashboardBusiness } from "@/services/dashboard/mockDashboard";

export default function DashboardBusinessPage() {
  const business = getDashboardBusiness();
  const branches = getDashboardBranches();

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="Business"
        description="View-only business profile and branch configuration."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="bg-background/60">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Business details (mock).</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-3 rounded-lg border bg-background/60 px-3 py-2">
              <div className="text-muted-foreground">Name</div>
              <div className="font-medium">{business.name}</div>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-lg border bg-background/60 px-3 py-2">
              <div className="text-muted-foreground">Slug</div>
              <Badge variant="outline">{business.slug}</Badge>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-lg border bg-background/60 px-3 py-2">
              <div className="text-muted-foreground">Google review URL</div>
              <a
                className="max-w-[260px] truncate font-medium underline underline-offset-4"
                href={business.googleReviewUrl}
                target="_blank"
                rel="noreferrer"
              >
                {business.googleReviewUrl}
              </a>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-background/60">
          <CardHeader>
            <CardTitle>Branches</CardTitle>
            <CardDescription>Multi-location ready.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {branches.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between gap-3 rounded-lg border bg-background/60 px-3 py-2"
              >
                <div className="min-w-0">
                  <div className="truncate font-medium">{b.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {b.city ? `${b.city} • ` : ""}QR slug: {b.qrSlug}
                  </div>
                </div>
                <Link
                  className="text-xs font-medium text-primary underline underline-offset-4"
                  href={`/dashboard/qr`}
                >
                  View QR
                </Link>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

