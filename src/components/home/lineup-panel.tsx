"use client";

import { AudioLines, RefreshCcw, Sparkles, Trash2 } from "lucide-react";

import { Button } from "@/components/shared/button";
import { clampMetric, cn, formatDuration, formatTimeWindow, parseTimeLabel } from "@/lib/utils";
import { Experience } from "@/types/experience";

type LineupPanelProps = {
  selectedExperiences: Experience[];
  isPending: boolean;
  onRemove: (id: string) => void;
  onClear: () => void;
};

function formatClock(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

function Meter({
  label,
  value,
  colorClass
}: {
  label: string;
  value: number;
  colorClass: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm text-ink/62">
        <span>{label}</span>
        <span>{(value / 20).toFixed(1)}/5</span>
      </div>
      <div className="h-2 rounded-full bg-ink/8">
        <div className={cn("h-full rounded-full", colorClass)} style={{ width: `${clampMetric(value)}%` }} />
      </div>
    </div>
  );
}

export function LineupPanel({ selectedExperiences, isPending, onRemove, onClear }: LineupPanelProps) {
  const totalDuration = selectedExperiences.reduce((sum, item) => sum + item.duration, 0);
  const earliestStart = selectedExperiences.reduce(
    (start, item) => Math.min(start, parseTimeLabel(item.start)),
    Number.POSITIVE_INFINITY
  );
  const latestEnd = selectedExperiences.reduce(
    (end, item) => Math.max(end, parseTimeLabel(item.start) + item.duration),
    0
  );
  const averageEnergy =
    selectedExperiences.reduce((sum, item) => sum + item.energy, 0) / (selectedExperiences.length || 1);
  const averageCrowd =
    selectedExperiences.reduce((sum, item) => sum + item.crowd, 0) / (selectedExperiences.length || 1);
  const averageSurprise =
    selectedExperiences.reduce((sum, item) => sum + item.surprise, 0) / (selectedExperiences.length || 1);
  const diversityScore = new Set(selectedExperiences.map((item) => item.kind)).size;

  return (
    <aside className="glass-panel sticky top-6 overflow-hidden rounded-[32px] border border-white/80 bg-white/82 p-5 shadow-card backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-r from-clementine/16 via-ember/10 to-aqua/16" />

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="section-kicker text-[11px]">Your pocket festival</p>
            <h3 className="mt-3 font-display text-3xl text-ink">Lineup builder</h3>
            <p className="mt-2 text-sm leading-6 text-ink/66">
              Pick the moments that deserve a place in your night. The lineup stays in local storage.
            </p>
          </div>
          <div className="rounded-full border border-ink/8 bg-paper/90 px-4 py-2 text-sm font-semibold text-ink">
            {selectedExperiences.length} selected
          </div>
        </div>

        {selectedExperiences.length === 0 ? (
          <div className="mt-8 rounded-[24px] border border-dashed border-ink/16 bg-paper/72 p-5">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-clementine shadow-soft">
              <Sparkles className="h-5 w-5" />
            </div>
            <p className="mt-4 text-lg font-semibold text-ink">Nothing picked yet.</p>
            <p className="mt-2 text-sm leading-6 text-ink/64">
              Try combining one warm opener, one atmospheric detour, and one obvious finale. It makes
              the page feel like a real product instead of a static gallery.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-8 space-y-3">
              {selectedExperiences.map((experience, index) => (
                <div
                  key={experience.id}
                  className="flex items-center gap-4 rounded-[22px] border border-white/80 bg-paper/78 p-4 shadow-soft"
                >
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-sm font-bold text-white",
                      experience.accent.from,
                      experience.accent.to
                    )}
                  >
                    {index + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">{experience.title}</p>
                    <p className="truncate text-sm text-ink/58">
                      {experience.kind} · {experience.start} · {experience.zone}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    className="h-10 w-10 rounded-full px-0"
                    onClick={() => onRemove(experience.id)}
                    aria-label={`Remove ${experience.title} from lineup`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[22px] border border-white/70 bg-white/75 p-4 shadow-soft">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/48">Runtime</p>
                <p className="mt-3 text-2xl font-semibold text-ink">{formatDuration(totalDuration)}</p>
              </div>
              <div className="rounded-[22px] border border-white/70 bg-white/75 p-4 shadow-soft">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/48">Window</p>
                <p className="mt-3 text-2xl font-semibold text-ink">
                  {selectedExperiences.length
                    ? formatTimeWindow(formatClock(earliestStart), formatClock(latestEnd))
                    : "18:00 - 22:00"}
                </p>
              </div>
              <div className="rounded-[22px] border border-white/70 bg-white/75 p-4 shadow-soft">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/48">Formats</p>
                <p className="mt-3 text-2xl font-semibold text-ink">{diversityScore} types</p>
              </div>
              <div className="rounded-[22px] border border-white/70 bg-white/75 p-4 shadow-soft">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/48">Flow</p>
                <p className="mt-3 flex items-center gap-2 text-2xl font-semibold text-ink">
                  <AudioLines className="h-5 w-5 text-clementine" />
                  {averageEnergy > 4 ? "Punchy" : averageEnergy > 3 ? "Balanced" : "Soft"}
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-4 rounded-[24px] border border-white/70 bg-paper/78 p-5 shadow-soft">
              <Meter
                label="Energy"
                value={averageEnergy * 20}
                colorClass="bg-gradient-to-r from-clementine to-ember"
              />
              <Meter label="Crowd pull" value={averageCrowd * 20} colorClass="bg-gradient-to-r from-lagoon to-aqua" />
              <Meter
                label="Surprise"
                value={averageSurprise * 20}
                colorClass="bg-gradient-to-r from-[#355c7d] to-[#6c5b7b]"
              />
            </div>

            <Button variant="secondary" className="mt-6 w-full justify-center" onClick={onClear}>
              <RefreshCcw className={cn("h-4 w-4", isPending && "animate-spin")} />
              Clear lineup
            </Button>
          </>
        )}
      </div>
    </aside>
  );
}
