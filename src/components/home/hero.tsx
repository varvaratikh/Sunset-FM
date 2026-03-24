import Link from "next/link";
import { ArrowRight, LayoutPanelTop, Sparkles, Ticket } from "lucide-react";

import { HeroVisual } from "@/components/home/hero-visual";
import { Reveal } from "@/components/shared/reveal";
import { buttonStyles } from "@/components/shared/button";
import { cn } from "@/lib/utils";

const heroStats = [
  { value: "8 curated acts", label: "across music, installations, workshops, and late-night stops" },
  { value: "Persistent lineup", label: "saved in the browser so the experience feels product-shaped" },
  { value: "Motion-first UI", label: "with scroll reveals, layered gradients, and a 3D signal core" }
];

export function Hero() {
  return (
    <section className="shell relative pt-6 sm:pt-10 lg:pt-14">
      <div className="relative overflow-hidden rounded-[36px] border border-white/70 bg-white/58 px-6 py-7 shadow-card backdrop-blur-xl sm:px-8 sm:py-9 lg:px-10 lg:py-10">
        <div className="absolute -left-20 top-0 h-56 w-56 rounded-full bg-clementine/18 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-aqua/16 blur-3xl" />

        <div className="relative grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-4 py-2 text-sm font-semibold text-ink shadow-soft">
                <Sparkles className="h-4 w-4 text-clementine" />
                Sunset FM
                <span className="text-ink/48">interactive pocket festival</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-6 font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-[5.1rem]">
                Curate a tiny festival that feels alive before the first beat even lands.
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-base leading-7 text-ink/72 sm:text-lg">
                This concept piece turns a playful event planner into a polished frontend showcase:
                animated discovery, browser-saved state, tactile cards, and a 3D hero that gives the
                whole thing its own signal.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="#discover" className={buttonStyles("primary")}>
                  Explore the lineup
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/experiences/velvet-loop" className={buttonStyles("secondary")}>
                  Open an act page
                  <LayoutPanelTop className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {heroStats.map((stat, index) => (
                <Reveal key={stat.value} delay={0.32 + index * 0.08}>
                  <div className="rounded-[24px] border border-white/70 bg-paper/80 p-4 shadow-soft backdrop-blur">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink/48">Signal</p>
                    <p className="mt-2 text-lg font-semibold text-ink">{stat.value}</p>
                    <p className="mt-2 text-sm leading-6 text-ink/64">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.56}>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-ink/70">
                {[
                  "Responsive from mobile to wide screens",
                  "Framer Motion choreography",
                  "Route-level detail pages",
                  "Tailwind design system tokens"
                ].map((item) => (
                  <span
                    key={item}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/72 px-4 py-2 shadow-soft"
                    )}
                  >
                    <Ticket className="h-4 w-4 text-lagoon" />
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2} className="lg:pl-4">
            <HeroVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
