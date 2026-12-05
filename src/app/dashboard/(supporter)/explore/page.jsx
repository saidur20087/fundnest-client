import { Suspense } from "react";
import ExploreCampaigns from "@/components/ExploreCampaigns";
import { PageLoader } from "@/components/ui/kit";

export default function DashboardExplorePage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ExploreCampaigns embedded heading="Explore campaigns" subtitle="Find a project to support with your credits." />
    </Suspense>
  );
}
