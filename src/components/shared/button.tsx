import { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-ink text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-midnight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
  secondary:
    "border border-ink/12 bg-white/70 text-ink transition hover:-translate-y-0.5 hover:border-ink/20 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
  ghost:
    "bg-transparent text-ink transition hover:bg-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
} as const;

type ButtonVariant = keyof typeof variants;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
};

export function buttonStyles(variant: ButtonVariant = "primary") {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold tracking-tight",
    variants[variant]
  );
}

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return <button className={cn(buttonStyles(variant), className)} {...props} />;
}
