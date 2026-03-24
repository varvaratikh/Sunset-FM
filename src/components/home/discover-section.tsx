"use client";

import { ChangeEvent, useDeferredValue, useEffect, useState, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";

import { ExperienceCard } from "@/components/home/experience-card";
import { LineupPanel } from "@/components/home/lineup-panel";
import { Reveal } from "@/components/shared/reveal";
import { SectionShell } from "@/components/shared/section-shell";
import { Experience } from "@/types/experience";

const STORAGE_KEY = "sunset-fm-lineup";

type DiscoverSectionProps = {
  experiences: Experience[];
  kinds: readonly string[];
};

export function DiscoverSection({ experiences, kinds }: DiscoverSectionProps) {
  const [query, setQuery] = useState("");
  const [activeKind, setActiveKind] = useState("All");
  const [lineup, setLineup] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isPending, startTransition] = useTransition();
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    const storedLineup = window.localStorage.getItem(STORAGE_KEY);

    if (storedLineup) {
      try {
        setLineup(JSON.parse(storedLineup));
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lineup));
  }, [hydrated, lineup]);

  const normalizedQuery = deferredQuery.trim().toLowerCase();

  const filteredExperiences = experiences.filter((experience) => {
    const matchesKind = activeKind === "All" || experience.kind === activeKind;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      [experience.title, experience.zone, experience.kind, experience.description, ...experience.tags]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);

    return matchesKind && matchesQuery;
  });

  const selectedExperiences = lineup
    .map((id) => experiences.find((experience) => experience.id === id))
    .filter(Boolean) as Experience[];

  function handleQueryChange(event: ChangeEvent<HTMLInputElement>) {
    const nextValue = event.target.value;

    startTransition(() => {
      setQuery(nextValue);
    });
  }

  function handleKindChange(kind: string) {
    startTransition(() => {
      setActiveKind(kind);
    });
  }

  function handleToggleExperience(id: string) {
    startTransition(() => {
      setLineup((currentLineup) =>
        currentLineup.includes(id)
          ? currentLineup.filter((item) => item !== id)
          : [...currentLineup, id]
      );
    });
  }

  function handleClearLineup() {
    startTransition(() => {
      setLineup([]);
    });
  }

  return (
    <SectionShell
      id="discover"
      eyebrow="Discovery + curation"
      title="Browse the lineup, then sculpt a version of the night that actually has rhythm."
      description="This section does the real product work: typed content, live filtering, motion-rich cards, and a lineup panel that keeps state in the browser so the page feels interactive instead of purely decorative."
    >
      <div className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        <div className="space-y-6">
          <Reveal>
            <div className="rounded-[30px] border border-white/80 bg-white/74 p-5 shadow-soft backdrop-blur-xl sm:p-6">
              <div className="grid gap-5">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/34" />
                  <input
                    type="text"
                    value={query}
                    onChange={handleQueryChange}
                    placeholder="Search by act, mood, zone, or tag"
                    className="h-14 w-full rounded-2xl border border-ink/10 bg-paper/78 pl-12 pr-4 text-sm text-ink outline-none ring-0 transition placeholder:text-ink/38 focus:border-ink/20"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  {kinds.map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => handleKindChange(kind)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                        activeKind === kind
                          ? "bg-ink text-white shadow-soft"
                          : "border border-ink/10 bg-white/78 text-ink hover:border-ink/20"
                      }`}
                    >
                      {kind}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ink/58">
                  <p>
                    {filteredExperiences.length} matching moments
                    {hydrated && selectedExperiences.length > 0 ? ` · ${selectedExperiences.length} in your lineup` : ""}
                  </p>
                  <p>{isPending ? "Refreshing the signal..." : "Ready to curate."}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <motion.div layout className="grid gap-5 xl:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filteredExperiences.map((experience, index) => (
                <motion.div
                  key={experience.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.32, delay: index * 0.04 }}
                >
                  <ExperienceCard
                    experience={experience}
                    selected={lineup.includes(experience.id)}
                    onToggle={handleToggleExperience}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        <Reveal delay={0.08}>
          <LineupPanel
            selectedExperiences={selectedExperiences}
            isPending={isPending}
            onRemove={handleToggleExperience}
            onClear={handleClearLineup}
          />
        </Reveal>
      </div>
    </SectionShell>
  );
}
