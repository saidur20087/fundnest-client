"use client";

import { api } from "@/lib/api";
import { useAsync } from "@/lib/useAsync";
import AnimatedNumber from "./AnimatedNumber";
import SectionHeading from "./SectionHeading";

export default function Impact() {
  const { data } = useAsync(() => api("/stats/public"), []);
  const items = [
    ["Credits raised", data?.totalRaised],
    ["Active campaigns", data?.campaigns],
    ["Creators", data?.creators],
    ["Supporters", data?.supporters],
  ];
  return (
    <section className="bg-[#0d2a20] py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading light eyebrow="Platform impact in numbers" title="Small contributions," highlight="big results" />
        <dl className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {items.map(([label, value]) => (
            <div key={label}>
              <dd className="font-display text-4xl font-bold text-accent sm:text-5xl"><AnimatedNumber value={value || 0} /></dd>
              <dt className="mt-2 text-sm font-semibold text-white/75">{label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
