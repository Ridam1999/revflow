import Link from "next/link";

import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <AppShell>
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col gap-5 pt-2">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="inline-block size-1.5 rounded-full bg-primary" />
            AI-assisted reviews, done right
          </div>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Turn a QR scan into an authentic review—without the blank page.
          </h1>
          <p className="text-base leading-7 text-muted-foreground">
            RevFlow helps customers express their experience naturally, boosts completion rates,
            and captures actionable private feedback—without review fraud.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/r/demo">Try the demo flow</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/dashboard">View dashboard</Link>
            </Button>
          </div>

          <div className="grid gap-3 pt-2 sm:grid-cols-3">
            <div className="rounded-xl border bg-background/60 p-4">
              <div className="text-sm font-medium">Low friction</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Rating → tags → draft → Google.
              </div>
            </div>
            <div className="rounded-xl border bg-background/60 p-4">
              <div className="text-sm font-medium">Human drafts</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Natural tone, no hype.
              </div>
            </div>
            <div className="rounded-xl border bg-background/60 p-4">
              <div className="text-sm font-medium">Private feedback</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Capture issues without gating.
              </div>
            </div>
          </div>
        </div>

        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>What customers see</CardTitle>
            <CardDescription>A fast, premium flow optimized for mobile.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border bg-background/60 p-4 text-sm">
              <div className="font-medium">1) Choose rating</div>
              <div className="mt-1 text-muted-foreground">Tap once—no account needed here.</div>
            </div>
            <div className="rounded-xl border bg-background/60 p-4 text-sm">
              <div className="font-medium">2) Pick quick tags</div>
              <div className="mt-1 text-muted-foreground">Food, service, ambience, hygiene…</div>
            </div>
            <div className="rounded-xl border bg-background/60 p-4 text-sm">
              <div className="font-medium">3) Generate a draft</div>
              <div className="mt-1 text-muted-foreground">Edit if you want, then copy.</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

