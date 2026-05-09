"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import type { Branch } from "@/services/dashboard/mockDashboard";
import { cn } from "@/lib/utils";

export function BranchSwitcher({
  branches,
  className,
}: {
  branches: Branch[];
  className?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selected = searchParams.get("branch") ?? branches[0]?.id ?? "";

  const options = React.useMemo(
    () =>
      branches.map((b) => ({
        value: b.id,
        label: `${b.name}${b.city ? ` • ${b.city}` : ""}`,
      })),
    [branches]
  );

  function onChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const next = new URLSearchParams(searchParams);
    next.set("branch", e.target.value);
    router.push(`${pathname}?${next.toString()}`);
  }

  return (
    <label className={cn("flex items-center gap-2", className)}>
      <span className="text-xs font-medium text-muted-foreground">Branch</span>
      <select
        aria-label="Select branch"
        value={selected}
        onChange={onChange}
        className="h-8 rounded-lg border bg-background/60 px-2.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

