import { Suspense } from "react";
import SuccessClient from "./SuccessClient";
import { PageLoader } from "@/components/ui/kit";

export default function PurchaseSuccessPage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <SuccessClient />
    </Suspense>
  );
}
