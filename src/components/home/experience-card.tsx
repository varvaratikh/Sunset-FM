"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock3, MapPin, Plus, Trash2 } from "lucide-react";

import { Button, buttonStyles } from "@/components/shared/button";
import { cn, formatDuration } from "@/lib/utils";
import { Experience } from "@/types/experience";

type ExperienceCardProps = {
  experience: Experience;
  selected: boolean;
  onToggle: (id: string) => void;
};

export function ExperienceCard({ experience, selected, onToggle }: ExperienceCardProps) {
  return (
    <motion.article
      layout
      className={cn(
        "group relative overflow-hidden rounded-[30px] border border-white/80 bg-white/76 p-5 shadow-soft backdrop-blur-xl transition",
        selected && "ring-2 ring-ink/10",
        experience.accent.glow
      )}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
    >
      <div className={cn("absolute inset-x-0 top-0 h-28 bg-gradient-to-br opacity-95", experience.accent.from, experience.accent.to)} />
      <div className="absolute inset-x-0 top-24 h-16 bg-gradient-to-b from-white/15 via-white/80 to-white/95" />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/80">{experience.kind}</p>
            <h3 className="mt-2 font-display text-3xl leading-none text-midnight">{experience.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-ink/70">{experience.tagline}</p>
          </div>

          <Button
            variant={selected ? "secondary" : "primary"}
            className={cn("h-11 w-11 rounded-full px-0", selected && "bg-white text-ink")}
            onClick={() => onToggle(experience.id)}
            aria-label={selected ? `Remove ${experience.title} from lineup` : `Add ${experience.title} to lineup`}
          >
            {selected ? <Trash2 className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </Button>
        </div>

        <div className="mt-6 grid gap-3 text-sm text-ink/72 sm:grid-cols-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-ink/8 bg-paper/80 px-3 py-2">
            <MapPin className="h-4 w-4 text-clementine" />
            {experience.zone}
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-ink/8 bg-paper/80 px-3 py-2">
            <Clock3 className="h-4 w-4 text-clementine" />
            {experience.start} · {formatDuration(experience.duration)}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {experience.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-ink/8 bg-white/72 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink/58"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between text-sm text-ink/56">
            <span>Energy</span>
            <span>{experience.energy.toFixed(1)}/5</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-ink/8">
            <div
              className="h-full rounded-full bg-gradient-to-r from-clementine to-ember"
              style={{ width: `${(experience.energy / 5) * 100}%` }}
            />
          </div>
        </div>

        <Link href={`/experiences/${experience.slug}`} className={cn(buttonStyles("ghost"), "mt-6 w-full justify-between border border-ink/8 bg-paper/78")}>
          Open act page
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.article>
  );
}
