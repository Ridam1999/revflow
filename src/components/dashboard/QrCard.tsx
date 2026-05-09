"use client";

import Link from "next/link";
import QRCode from "react-qr-code";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function QrCard({
  title,
  subtitle,
  qrSlug,
}: {
  title: string;
  subtitle?: string;
  qrSlug: string;
}) {
  const url = `/r/${encodeURIComponent(qrSlug)}`;

  return (
    <Card className="bg-background/60">
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-3">
          <span className="truncate">{title}</span>
          <Badge variant="outline">{qrSlug}</Badge>
        </CardTitle>
        {subtitle ? <CardDescription>{subtitle}</CardDescription> : null}
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-[140px_1fr] sm:items-start">
        <div className="rounded-xl border bg-background p-3">
          <QRCode value={typeof window === "undefined" ? "https://example.com" : window.location.origin + url} size={110} />
        </div>
        <div className="flex flex-col gap-2">
          <div className="text-sm text-muted-foreground">Destination</div>
          <div className="flex flex-wrap items-center gap-2">
            <code className="rounded-lg border bg-background px-2.5 py-1 text-xs">{url}</code>
            <Button asChild size="sm">
              <Link href={url}>Open</Link>
            </Button>
            <Button size="sm" variant="outline" disabled>
              Download (soon)
            </Button>
          </div>
          <div className="text-xs text-muted-foreground">
            Tip: print this on table tents, receipts, or a counter stand.
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

