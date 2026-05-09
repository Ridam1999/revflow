export type Business = {
  name: string;
  slug: string;
  googleReviewUrl: string;
  logoUrl?: string;
};

export type Branch = {
  id: string;
  name: string;
  city?: string;
  qrSlug: string;
};

export type DashboardMetrics = {
  scans: number;
  redirects: number;
  completionRate: number; // 0..1
  avgRating: number; // 1..5
  ratingDist: Record<1 | 2 | 3 | 4 | 5, number>;
};

export type TrendPoint = {
  date: string; // yyyy-mm-dd
  scans: number;
  avgRating: number;
};

export type DashboardOverview = {
  metrics: DashboardMetrics;
  trends7d: TrendPoint[];
  insights: {
    topPraiseTheme: string;
    recurringComplaint: string;
    sentimentTrend: string;
  };
};

export function getDashboardBusiness(): Business {
  return {
    name: "Demo Cafe Group",
    slug: "demo",
    googleReviewUrl: "https://www.google.com/maps",
  };
}

export function getDashboardBranches(): Branch[] {
  return [
    { id: "b1", name: "Demo Cafe • Downtown", city: "Mumbai", qrSlug: "demo" },
    { id: "b2", name: "Demo Cafe • Mall", city: "Mumbai", qrSlug: "demo-mall" },
    { id: "b3", name: "Demo Cafe • Airport", city: "Mumbai", qrSlug: "demo-airport" },
  ];
}

function seeded(branchId: string) {
  let x = 0;
  for (let i = 0; i < branchId.length; i += 1) x = (x * 31 + branchId.charCodeAt(i)) % 100000;
  return () => {
    x = (x * 1664525 + 1013904223) % 4294967296;
    return x / 4294967296;
  };
}

export function getDashboardOverview(branchId?: string): DashboardOverview {
  const id = branchId ?? getDashboardBranches()[0]?.id ?? "b1";
  const rnd = seeded(id);

  const scans = Math.floor(1200 + rnd() * 900);
  const redirects = Math.floor(scans * (0.55 + rnd() * 0.2));
  const completionRate = 0.22 + rnd() * 0.12;
  const avgRating = Number((3.9 + rnd() * 0.7).toFixed(1));

  const ratingDist = {
    1: Math.floor(5 + rnd() * 18),
    2: Math.floor(6 + rnd() * 22),
    3: Math.floor(18 + rnd() * 40),
    4: Math.floor(55 + rnd() * 65),
    5: Math.floor(80 + rnd() * 90),
  } as Record<1 | 2 | 3 | 4 | 5, number>;

  const today = new Date();
  const trends7d: TrendPoint[] = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const date = d.toISOString().slice(0, 10);
    const base = 120 + i * 8;
    const noise = Math.floor((rnd() - 0.5) * 40);
    const dayScans = Math.max(40, base + noise);
    const dayRating = Number((avgRating + (rnd() - 0.5) * 0.3).toFixed(1));
    return { date, scans: dayScans, avgRating: dayRating };
  });

  const insights = {
    topPraiseTheme: "Fast service",
    recurringComplaint: "Wait time during peak hours",
    sentimentTrend: "Improving",
  };

  return {
    metrics: {
      scans,
      redirects,
      completionRate,
      avgRating,
      ratingDist,
    },
    trends7d,
    insights,
  };
}

