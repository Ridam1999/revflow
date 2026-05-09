import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function InsightCard({
  title,
  description,
  items,
  className,
}: {
  title: string;
  description?: string;
  items: Array<{ label: string; value: string }>;
  className?: string;
}) {
  return (
    <Card className={cn("bg-background/60", className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        {items.map((it) => (
          <div
            key={it.label}
            className="flex items-center justify-between gap-3 rounded-lg border bg-background/60 px-3 py-2"
          >
            <div className="text-muted-foreground">{it.label}</div>
            <div className="font-medium">{it.value}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

