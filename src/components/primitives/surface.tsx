import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type SurfaceTone = "base" | "raised" | "accent" | "muted";
type SurfacePadding = "none" | "sm" | "md" | "lg";

export type SurfaceProps = HTMLAttributes<HTMLDivElement> & {
  tone?: SurfaceTone;
  padding?: SurfacePadding;
};

const toneClasses: Record<SurfaceTone, string> = {
  base: "border border-ui-border bg-ui-card",
  raised: "border border-ui-border bg-ui-card shadow-[0_6px_26px_rgba(0,0,0,0.34)]",
  accent: "border border-[color:var(--ui-accent-glow)] bg-gradient-to-br from-ui-card to-[color:rgba(255,107,44,0.12)]",
  muted: "border border-ui-border bg-ui-surface",
};

const paddingClasses: Record<SurfacePadding, string> = {
  none: "p-0",
  sm: "p-3",
  md: "p-4",
  lg: "p-5",
};

export function Surface({ tone = "base", padding = "md", className, ...props }: SurfaceProps) {
  return (
    <div
      className={cn("rounded-[var(--radius-lg)]", toneClasses[tone], paddingClasses[padding], className)}
      {...props}
    />
  );
}
