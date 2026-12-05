"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Cpu, Palette, Users, HeartPulse, GraduationCap, Leaf } from "lucide-react";
import SectionHeading from "./SectionHeading";

const cats = [
  { name: "Technology", icon: Cpu, text: "Tools and devices" },
  { name: "Art", icon: Palette, text: "Murals, music, crafts" },
  { name: "Community", icon: Users, text: "Neighbourhood projects" },
  { name: "Health", icon: HeartPulse, text: "Care and medicine" },
  { name: "Education", icon: GraduationCap, text: "Schools and learning" },
  { name: "Environment", icon: Leaf, text: "Water, trees, energy" },
];

export default function Categories() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="Explore by category" title="Support what you" highlight="care about" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {cats.map((c, i) => (
          <motion.div key={c.name} initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
            <Link href={`/campaigns?category=${encodeURIComponent(c.name)}`} className="card flex h-full items-center gap-4 p-5 transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10">
              <span className="rounded-xl bg-[#e3f3ec] p-3 text-brand"><c.icon size={24} /></span>
              <span><b className="block text-base">{c.name}</b><span className="text-xs text-muted">{c.text}</span></span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
