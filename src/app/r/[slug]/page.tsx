import { getRestaurantBySlug } from "@/services/restaurants/getRestaurantBySlug";
import { ReviewFlow } from "@/components/review/ReviewFlow";
import { AppShell } from "@/components/layout/AppShell";

export default async function ReviewSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);

  return (
    <AppShell className="flex flex-col">
      <div className="flex flex-1 items-start justify-center py-2">
        <ReviewFlow restaurant={restaurant} />
      </div>
    </AppShell>
  );
}

