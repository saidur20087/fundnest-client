import Link from "next/link";
import { Calendar, Target } from "lucide-react";
import { CampaignImage, ProgressBar } from "@/components/ui/kit";
import { daysLeft, formatDate, percent } from "@/lib/utils";

/** compact = Top Funded section (image, title, amount raised) */
export default function CampaignCard({ campaign: c, compact = false }) {
  const left = daysLeft(c.deadline);
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10">
      <div className="relative overflow-hidden">
        <CampaignImage src={c.imageUrl} category={c.category} title={c.title} className="h-48 transition duration-500 group-hover:scale-105" />
        <span className="badge absolute left-3 top-3 bg-white/95 text-brand-dark shadow">{c.category}</span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 min-h-[3rem] text-lg font-bold leading-snug tracking-tight">{c.title}</h3>
        {!compact && <p className="mt-1 text-xs text-muted">by <span className="font-semibold text-ink">{c.creatorName}</span></p>}

        <div className="mt-4">
          <ProgressBar raised={c.amountRaised} goal={c.fundingGoal} />
          <div className="mt-2 flex items-baseline justify-between text-sm">
            <span><b className="text-brand">{(c.amountRaised || 0).toLocaleString()}</b> <span className="text-muted">credits raised</span></span>
            <span className="text-xs font-bold text-muted">{percent(c.amountRaised, c.fundingGoal)}%</span>
          </div>
        </div>

        {!compact && (
          <div className="mt-3 flex items-center justify-between text-xs text-muted">
            <span className="flex items-center gap-1"><Target size={13} /> Goal {(c.fundingGoal || 0).toLocaleString()}</span>
            <span className="flex items-center gap-1"><Calendar size={13} /> {left > 0 ? `${left} days left` : formatDate(c.deadline)}</span>
          </div>
        )}

        <Link href={`/campaigns/${c._id}`} className="btn btn-primary mt-5 w-full">View Details</Link>
      </div>
    </article>
  );
}
