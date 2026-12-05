"use client";
import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, highlight, text, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      {eyebrow && <p className={`mb-2 text-xs font-extrabold uppercase tracking-widest ${light ? "text-accent" : "text-brand"}`}>{eyebrow}</p>}
      <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
        {title} {highlight && <span className={light ? "text-accent" : "text-brand"}>{highlight}</span>}
      </h2>
      {text && <p className={`mt-3 text-sm ${light ? "text-white/75" : "text-muted"}`}>{text}</p>}
    </motion.div>
  );
}
