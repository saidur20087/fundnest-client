"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ArrowRight, Rocket, ShieldCheck, Sparkles } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const slides = [
  {
    icon: Sparkles,
    tag: "Crowdfunding made simple",
    heading: "Fund ideas that change real lives",
    title: "Back clean water, schools, art and health projects with credits and see exactly where every contribution goes.",
    primary: { label: "Explore Campaigns", href: "/campaigns" },
    secondary: { label: "Create an account", href: "/auth/register" },
    bg: "linear-gradient(120deg, #0b3d2e 0%, #0b6b4f 55%, #2c8c68 100%)",
  },
  {
    icon: Rocket,
    tag: "For creators",
    heading: "Launch your campaign in minutes",
    title: "Tell your story, set a goal and reach supporters who believe in you. Withdraw what you raise once it is approved.",
    primary: { label: "Start as a Creator", href: "/auth/register" },
    secondary: { label: "See top campaigns", href: "/campaigns" },
    bg: "linear-gradient(120deg, #3a2a05 0%, #8a5a00 55%, #c88a12 100%)",
  },
  {
    icon: ShieldCheck,
    tag: "Safe and transparent",
    heading: "Every campaign is reviewed first",
    title: "Admins approve each campaign, creators review each contribution, and credits come back if something is rejected.",
    primary: { label: "How it works", href: "#how-it-works" },
    secondary: { label: "Browse campaigns", href: "/campaigns" },
    bg: "linear-gradient(120deg, #11263d 0%, #1d4f7c 55%, #2f7bb5 100%)",
  },
];

export default function HeroSlider() {
  return (
    <section aria-label="Featured">
      <Swiper
        className="hero-swiper"
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
      >
        {slides.map((s) => (
          <SwiperSlide key={s.heading}>
            <div className="relative overflow-hidden px-4 py-20 text-white sm:px-6 md:py-28" style={{ background: s.bg }}>
              <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/10" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-white/5" aria-hidden="true" />

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="relative mx-auto max-w-4xl px-6 text-center md:px-12"
              >
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
                  <s.icon size={14} /> {s.tag}
                </span>
                <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">{s.heading}</h1>
                <p className="mx-auto mt-5 max-w-2xl text-base text-white/85 sm:text-lg">{s.title}</p>
                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link href={s.primary.href} className="btn btn-accent px-6 py-3">{s.primary.label} <ArrowRight size={16} /></Link>
                  <Link href={s.secondary.href} className="btn px-6 py-3 text-white" style={{ border: "1px solid rgba(255,255,255,.4)" }}>{s.secondary.label}</Link>
                </div>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
