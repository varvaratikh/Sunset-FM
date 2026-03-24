import { Layers3, MonitorSmartphone, Sparkles } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { SectionShell } from "@/components/shared/section-shell";

const principles = [
  {
    title: "Motion with hierarchy",
    description:
      "The animation system pushes attention toward the right places: hero reveal, card hover, filtered transitions, and soft emphasis in the sticky lineup.",
    icon: Sparkles
  },
  {
    title: "Component-led structure",
    description:
      "Discovery, detail pages, reusable CTA styles, and typed data are split cleanly, so the project reads like a real product build rather than one oversized file.",
    icon: Layers3
  },
  {
    title: "Responsive on purpose",
    description:
      "The layout keeps its visual personality on mobile, not just desktop. Cards stack cleanly, the hero stays dramatic, and the sticky panel degrades gracefully.",
    icon: MonitorSmartphone
  }
];

export function ProcessStrip() {
  return (
    <SectionShell
      eyebrow="Why it lands"
      title="The project stays fun on the surface, but the implementation choices still read as experienced."
      description="It gives you something more useful than another generic dashboard clone: a strong visual identity, product thinking, and just enough interaction depth to feel like mid-level work."
      className="pt-8 lg:pt-14"
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {principles.map((principle, index) => {
          const Icon = principle.icon;

          return (
            <Reveal key={principle.title} delay={index * 0.08}>
              <article className="h-full rounded-[30px] border border-white/80 bg-white/74 p-6 shadow-soft backdrop-blur-xl">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-paper text-clementine shadow-soft">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-ink">{principle.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/66">{principle.description}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
