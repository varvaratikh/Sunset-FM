import { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionShellProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  className
}: SectionShellProps) {
  return (
    <section id={id} className={cn("shell py-14 sm:py-18 lg:py-24", className)}>
      <div className="mb-8 max-w-3xl sm:mb-12">
        <p className="section-kicker">{eyebrow}</p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink/72 sm:text-lg">{description}</p>
      </div>
      {children}
    </section>
  );
}
