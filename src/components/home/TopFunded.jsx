"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import CampaignCard from "@/components/CampaignCard";
import { CampaignCardSkeleton, EmptyState, ErrorBox } from "@/components/ui/kit";
import SectionHeading from "./SectionHeading";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export default function TopFunded() {
  const { data, loading, error, reload } = useAsync(() => api("/campaigns/top"), []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Top funded" title="Campaigns people are" highlight="rallying behind" text="The six campaigns that have raised the most credits so far." />
      {error ? (
        <ErrorBox message={error.message} onRetry={reload} />
      ) : loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <CampaignCardSkeleton key={i} />)}</div>
      ) : data.length === 0 ? (
        <EmptyState title="No campaigns yet" text="Approved campaigns will appear here." />
      ) : (
        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((c) => <motion.div key={c._id} variants={item}><CampaignCard campaign={c} compact /></motion.div>)}
        </motion.div>
      )}
      <div className="mt-12 flex justify-center">
        <Link href="/campaigns" className="btn btn-ghost px-6 py-3">See all campaigns <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}
