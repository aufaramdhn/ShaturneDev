import Link from "next/link";
import { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

type HudButtonProps = {
  href?: string;
  variant?: "primary" | "secondary";
  children: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"button">, "children">;

const buttonClass =
  "hud-control font-label group inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saturn-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-space-black [&_svg]:transition-transform [&_svg]:duration-300 group-hover:[&_svg]:translate-x-0.5";

const variants = {
  primary:
    "bg-saturn-cyan text-cyan-950 shadow-[0_0_24px_rgba(34,211,238,0.32)] hover:bg-cyan-100 hover:shadow-[0_0_34px_rgba(34,211,238,0.52)]",
  secondary:
    "border border-border-glow bg-slate-950/35 text-star-white hover:border-saturn-cyan/80 hover:bg-saturn-cyan/10 hover:text-saturn-cyan hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]",
};

export function HudButton({
  href,
  variant = "secondary",
  children,
  className,
  ...props
}: HudButtonProps) {
  const classes = cn(buttonClass, variants[variant], className);

  if (href) {
    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
