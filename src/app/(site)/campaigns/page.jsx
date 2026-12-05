import { Suspense } from "react";
import ExploreCampaigns from "@/components/ExploreCampaigns";
import { PageLoader } from "@/components/ui/kit";

export const metadata = { title: "Explore Campaigns | FundNest" };

export default function CampaignsPage() {
  // useSearchParams needs a Suspense boundary
  return (
    <Suspense fallback={<PageLoader />}>
      <ExploreCampaigns />
    </Suspense>
  );
}
