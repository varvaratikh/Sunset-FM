import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock3, Compass, MapPin, Sparkles } from "lucide-react";

import { buttonStyles } from "@/components/shared/button";
import { experiences, getExperienceBySlug, getRecommendedExperiences } from "@/data/experiences";
import { cn, formatDuration } from "@/lib/utils";

type ExperiencePageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return experiences.map((experience) => ({ slug: experience.slug }));
}

export function generateMetadata({ params }: ExperiencePageProps): Metadata {
  const experience = getExperienceBySlug(params.slug);

  if (!experience) {
    return {
      title: "Experience Not Found | Sunset FM"
    };
  }

  return {
    title: `${experience.title} | Sunset FM`,
    description: experience.tagline
  };
}

export default function ExperiencePage({ params }: ExperiencePageProps) {
  const experience = getExperienceBySlug(params.slug);

  if (!experience) {
    notFound();
  }

  const recommendedExperiences = getRecommendedExperiences(experience.id);

  return (
    <main className="pb-14 pt-6 sm:pt-10">
      <section className="shell">
        <Link href="/" className={buttonStyles("secondary")}>
          <ArrowLeft className="h-4 w-4" />
          Back to the lineup
        </Link>

        <div className="mt-5 overflow-hidden rounded-[36px] border border-white/80 bg-white/74 shadow-card backdrop-blur-xl">
          <div className={cn("relative overflow-hidden bg-gradient-to-br px-6 py-10 sm:px-8 lg:px-10 lg:py-12", experience.accent.from, experience.accent.to)}>
            <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-midnight/18 blur-3xl" />

            <div className="relative max-w-3xl">
              <div className="flex flex-wrap gap-3 text-sm font-semibold text-white/86">
                <span className="rounded-full border border-white/24 bg-white/10 px-4 py-2 backdrop-blur">
                  {experience.kind}
                </span>
                <span className="rounded-full border border-white/24 bg-white/10 px-4 py-2 backdrop-blur">
                  {experience.start} · {formatDuration(experience.duration)}
                </span>
                <span className="rounded-full border border-white/24 bg-white/10 px-4 py-2 backdrop-blur">
                  {experience.zone}
                </span>
              </div>
              <h1 className="mt-6 font-display text-4xl leading-none text-white sm:text-5xl lg:text-6xl">
                {experience.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/82 sm:text-lg">
                {experience.tagline}
              </p>
            </div>
          </div>

          <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-[1.08fr_0.92fr] lg:p-10">
            <div>
              <div className="rounded-[28px] border border-white/80 bg-paper/76 p-6 shadow-soft">
                <p className="section-kicker">Overview</p>
                <p className="mt-5 text-base leading-8 text-ink/72">{experience.description}</p>
                <p className="mt-4 text-base leading-8 text-ink/72">
                  <span className="font-semibold text-ink">Best for:</span> {experience.idealFor}
                </p>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <div className="rounded-[28px] border border-white/80 bg-white/78 p-6 shadow-soft">
                  <p className="section-kicker">Highlights</p>
                  <ul className="mt-5 space-y-3 text-sm leading-7 text-ink/70">
                    {experience.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <Sparkles className="mt-1 h-4 w-4 shrink-0 text-clementine" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[28px] border border-white/80 bg-white/78 p-6 shadow-soft">
                  <p className="section-kicker">What it adds</p>
                  <ul className="mt-5 space-y-3 text-sm leading-7 text-ink/70">
                    {experience.takeaways.map((takeaway) => (
                      <li key={takeaway} className="flex gap-3">
                        <Compass className="mt-1 h-4 w-4 shrink-0 text-lagoon" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-[28px] border border-white/80 bg-white/78 p-6 shadow-soft">
                <p className="section-kicker">Signal metrics</p>
                <div className="mt-5 space-y-5">
                  {[
                    { label: "Energy", value: experience.energy, color: "from-clementine to-ember" },
                    { label: "Crowd pull", value: experience.crowd, color: "from-lagoon to-aqua" },
                    { label: "Surprise", value: experience.surprise, color: "from-[#355c7d] to-[#6c5b7b]" }
                  ].map((metric) => (
                    <div key={metric.label}>
                      <div className="mb-2 flex items-center justify-between text-sm text-ink/62">
                        <span>{metric.label}</span>
                        <span>{metric.value.toFixed(1)}/5</span>
                      </div>
                      <div className="h-2 rounded-full bg-ink/8">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${metric.color}`}
                          style={{ width: `${(metric.value / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] border border-white/80 bg-paper/78 p-6 shadow-soft">
                <p className="section-kicker">Quick facts</p>
                <div className="mt-5 space-y-4 text-sm text-ink/68">
                  <div className="flex items-center gap-3">
                    <Clock3 className="h-4 w-4 text-clementine" />
                    <span>{experience.start} start time</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-clementine" />
                    <span>{experience.zone}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {experience.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-ink/10 bg-white/78 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink/56"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-[28px] border border-white/80 bg-midnight p-6 text-white shadow-soft">
                <p className="section-kicker border-white/14 bg-white/10 text-white/68">Next move</p>
                <p className="mt-4 text-lg font-semibold">Add this one to a lineup with a contrasting pace.</p>
                <p className="mt-3 text-sm leading-7 text-white/68">
                  The strongest combinations usually pair one energetic anchor with either an immersive reset
                  or a social stop. That contrast makes the product feel intentionally designed.
                </p>
                <Link href="/" className={`${buttonStyles("primary")} mt-6`}>
                  Return to builder
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="shell pt-10 sm:pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-kicker">Keep exploring</p>
            <h2 className="mt-4 font-display text-3xl text-ink sm:text-4xl">Two more moments worth pairing with it.</h2>
          </div>
          <Link href="/" className={buttonStyles("secondary")}>
            Back home
          </Link>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {recommendedExperiences.map((recommended) => (
            <Link
              key={recommended.id}
              href={`/experiences/${recommended.slug}`}
              className={cn(
                "group overflow-hidden rounded-[30px] border border-white/80 bg-white/76 shadow-soft transition hover:-translate-y-1",
                recommended.accent.glow
              )}
            >
              <div className={cn("h-28 bg-gradient-to-br", recommended.accent.from, recommended.accent.to)} />
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/48">
                      {recommended.kind}
                    </p>
                    <h3 className="mt-3 font-display text-3xl text-ink">{recommended.title}</h3>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-ink/38 transition group-hover:text-clementine" />
                </div>
                <p className="mt-3 text-sm leading-7 text-ink/66">{recommended.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
