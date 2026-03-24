"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { AudioLines, Flame, Sparkles, Waves } from "lucide-react";

const DynamicHeroScene = dynamic(
  () => import("@/components/home/hero-scene").then((module) => module.HeroScene),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 rounded-[30px] bg-[radial-gradient(circle_at_center,rgba(255,187,104,0.45),transparent_45%),radial-gradient(circle_at_20%_20%,rgba(87,217,213,0.32),transparent_35%),linear-gradient(160deg,rgba(255,255,255,0.65),rgba(255,255,255,0.18))]" />
    )
  }
);

const badges = [
  { label: "Warm opening", icon: Flame, className: "left-2 top-10 sm:left-0" },
  { label: "Reactive light", icon: Sparkles, className: "right-0 top-16" },
  { label: "Peak-energy finale", icon: AudioLines, className: "bottom-16 left-6 sm:left-10" },
  { label: "Ambient reset", icon: Waves, className: "bottom-8 right-4 sm:right-0" }
];

export function HeroVisual() {
  return (
    <div className="relative mx-auto h-[390px] w-full max-w-[560px] sm:h-[460px]">
      <div className="absolute inset-4 rounded-[36px] bg-white/40 blur-3xl" />
      <div className="absolute inset-0 rounded-[32px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.68),rgba(255,255,255,0.26))] shadow-card backdrop-blur-xl" />
      <div className="absolute inset-[18px] rounded-[28px] bg-hero-grid bg-[size:34px_34px] opacity-30" />
      <div className="absolute inset-0 overflow-hidden rounded-[32px]">
        <DynamicHeroScene />
      </div>

      {badges.map((badge, index) => {
        const Icon = badge.icon;

        return (
          <motion.div
            key={badge.label}
            className={`absolute ${badge.className} rounded-full border border-white/70 bg-white/82 px-4 py-2 text-sm font-semibold text-ink shadow-soft backdrop-blur ${index % 2 === 0 ? "hidden sm:flex" : "flex"}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <Icon className="mr-2 h-4 w-4 text-clementine" />
            {badge.label}
          </motion.div>
        );
      })}
    </div>
  );
}
