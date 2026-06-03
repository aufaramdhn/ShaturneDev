import { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type GlassPanelProps = ComponentPropsWithoutRef<"div">;

export function GlassPanel({ className, children, ...props }: GlassPanelProps) {
  return (
    <div className={cn("glass-panel interactive-panel rounded-lg", className)} {...props}>
      {children}
    </div>
  );
}
