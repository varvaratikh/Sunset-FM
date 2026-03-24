import Link from "next/link";
import { ArrowUpRight, CircleSlash2 } from "lucide-react";

import { buttonStyles } from "@/components/shared/button";
import { Reveal } from "@/components/shared/reveal";

export function SiteFooter() {
  return (
    <footer className="shell pb-12 pt-8 sm:pb-16">
      <Reveal>
        <div className="overflow-hidden rounded-[34px] border border-white/80 bg-midnight px-6 py-8 text-white shadow-card sm:px-8 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-4 py-2 text-sm font-semibold text-white/88">
                <CircleSlash2 className="h-4 w-4 text-ember" />
                Fictional product, real frontend craft
              </div>
              <h2 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">
                A portfolio piece should feel specific, not like the safest tutorial outcome.
              </h2>
              <p className="mt-4 text-base leading-7 text-white/70">
                Sunset FM leans into color, motion, and a playful concept while still showing architecture,
                responsiveness, typed state, and detail-oriented UI polish.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="#discover" className={buttonStyles("secondary")}>
                Curate again
              </Link>
              <Link href="/experiences/solar-drift" className={buttonStyles("primary")}>
                Open a detail page
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
