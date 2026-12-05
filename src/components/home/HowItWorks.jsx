"use client";

import { motion } from "framer-motion";
import { UserPlus, Search, HandCoins, Banknote } from "lucide-react";
import SectionHeading from "./SectionHeading";

const steps = [
  { icon: UserPlus, title: "Join and get credits", text: "Register as a Supporter (50 free credits) or a Creator (20 free credits)." },
  { icon: Search, title: "Find a campaign", text: "Browse approved campaigns, read the story and check the reward." },
  { icon: HandCoins, title: "Contribute", text: "Pledge credits. The creator reviews it, and credits return if it is rejected." },
  { icon: Banknote, title: "Raise and withdraw", text: "Creators withdraw what they raised once the admin pays it out." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-line bg-surface py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="How it works" title="From first credit to" highlight="funded project" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className="relative rounded-2xl border border-line bg-bg p-6"
            >
              <span className="absolute right-5 top-4 text-5xl font-extrabold text-brand/10">{i + 1}</span>
              <span className="mb-5 inline-flex rounded-xl bg-brand p-3 text-white"><s.icon size={22} /></span>
              <h3 className="mb-2 text-lg font-bold">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
