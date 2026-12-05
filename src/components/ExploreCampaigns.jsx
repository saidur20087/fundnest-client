"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import { CATEGORIES, SORT_OPTIONS } from "@/lib/constants";
import CampaignCard from "@/components/CampaignCard";
import { CampaignCardSkeleton, EmptyState, ErrorBox, Pagination } from "@/components/ui/kit";

const LIMIT = 9;

/** Used by the public /campaigns page and by the dashboard "Explore Campaigns" route. */
export default function ExploreCampaigns({ heading = "Explore campaigns", subtitle = "Back a project before its deadline passes.", embedded = false }) {
  const params = useSearchParams();
  const [input, setInput] = useState(params.get("search") || "");
  const [search, setSearch] = useState(params.get("search") || "");
  const [category, setCategory] = useState(params.get("category") || "");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  // wait until the person stops typing, then ask the server
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(input.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [input]);

  const { data, loading, error, reload } = useAsync(
    () => api("/campaigns", { query: { search, category, sort, page, limit: LIMIT } }),
    [search, category, sort, page]
  );

  const hasFilters = search || category;
  const clear = () => {
    setInput("");
    setSearch("");
    setCategory("");
    setSort("newest");
    setPage(1);
  };

  return (
    <div className={embedded ? "" : "mx-auto max-w-7xl px-4 py-10 sm:px-6"}>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{heading}</h1>
        <p className="mt-2 text-sm text-muted">{subtitle}</p>
      </div>

      <div className="card mb-8 grid gap-3 p-4 sm:p-5 md:grid-cols-[1fr_200px_200px]">
        <div className="relative">
          <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input className="input !pl-10" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search by title, creator or category..." aria-label="Search campaigns" />
        </div>
        <select className="input" value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} aria-label="Category">
          <option value="">All categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="input" value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} aria-label="Sort by">
          {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      <div className="mb-4 flex items-center justify-between text-sm text-muted">
        <span aria-live="polite">{loading ? "Loading..." : `${data?.total ?? 0} campaign${data?.total === 1 ? "" : "s"} found`}</span>
        {hasFilters && <button onClick={clear} className="inline-flex items-center gap-1 font-bold text-brand hover:underline"><X size={14} /> Clear filters</button>}
      </div>

      {error ? (
        <ErrorBox message={error.message} onRetry={reload} />
      ) : loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <CampaignCardSkeleton key={i} />)}</div>
      ) : data.items.length === 0 ? (
        <EmptyState title="No campaigns match your search" text="Try different words or clear the filters." action={<button className="btn btn-ghost" onClick={clear}>Clear filters</button>} />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((c) => <CampaignCard key={c._id} campaign={c} />)}</div>
          <Pagination page={data.page} pages={data.pages} onChange={(n) => { setPage(n); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
        </>
      )}
    </div>
  );
}
