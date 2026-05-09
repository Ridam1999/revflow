import Link from "next/link";
import { Suspense } from "react";

import { AppShell } from "@/components/layout/AppShell";
import { BranchSwitcher } from "@/components/dashboard/BranchSwitcher";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getDashboardBranches } from "@/services/dashboard/mockDashboard";

const NAV = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/qr", label: "QR" },
  { href: "/dashboard/insights", label: "Insights" },
  { href: "/dashboard/business", label: "Business" },
] as const;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const branches = getDashboardBranches();

  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div className="text-sm font-semibold tracking-tight">Dashboard</div>
            <div className="hidden h-4 w-px bg-border sm:block" />
            <Suspense
              fallback={
                <div className="flex items-center gap-2">
                  <div className="text-xs font-medium text-muted-foreground">Branch</div>
                  <div className="h-8 w-40 rounded-lg border bg-background/60" />
                </div>
              }
            >
              <BranchSwitcher branches={branches} />
            </Suspense>
          </div>

          <div className="flex items-center gap-2">
            <Button asChild size="sm" variant="outline">
              <Link href="/r/demo">Open demo flow</Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-[88px] space-y-2">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={cn(
                    "block rounded-xl border bg-background/60 px-3 py-2 text-sm font-medium text-foreground/90 hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  {n.label}
                </Link>
              ))}
            </div>
          </aside>

          <div className="space-y-4">
            <div className="lg:hidden">
              <div className="flex w-full gap-2 overflow-x-auto pb-1">
                {NAV.map((n) => (
                  <Link key={n.href} href={n.href} className="shrink-0">
                    <div className="rounded-full border bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground/90 hover:bg-accent hover:text-accent-foreground">
                      {n.label}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {children}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

