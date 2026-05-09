import { QrCard } from "@/components/dashboard/QrCard";
import { SectionHeader } from "@/components/dashboard/SectionHeader";
import { getDashboardBranches } from "@/services/dashboard/mockDashboard";

export default function DashboardQrPage() {
  const branches = getDashboardBranches();

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        title="QR"
        description="Branch QR codes that open the public review flow."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {branches.map((b) => (
          <QrCard
            key={b.id}
            title={b.name}
            subtitle={b.city ? `City: ${b.city}` : undefined}
            qrSlug={b.qrSlug}
          />
        ))}
      </div>
    </div>
  );
}

