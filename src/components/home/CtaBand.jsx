"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CtaBand() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-3xl p-10 text-center text-white sm:p-14"
        style={{ background: "linear-gradient(120deg, #0b3d2e, #0b6b4f)" }}
      >
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Have an idea worth funding?</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-white/80">Join FundNest today. Supporters start with 50 credits and creators with 20, so you can begin right away.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/auth/register" className="btn btn-accent px-7 py-3">Create your free account</Link>
          <Link href="/campaigns" className="btn px-7 py-3 text-white" style={{ border: "1px solid rgba(255,255,255,.4)" }}>Browse campaigns</Link>
        </div>
      </motion.div>
    </section>
  );
}
