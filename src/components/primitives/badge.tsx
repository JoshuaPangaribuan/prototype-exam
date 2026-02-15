import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type BadgeTone = "accent" | "success" | "info" | "muted";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
};

const toneClasses: Record<BadgeTone, string> = {
  accent: "border-[color:rgba(255,107,44,0.3)] bg-[color:rgba(255,107,44,0.18)] text-ui-accent",
  success: "border-[color:rgba(52,211,153,0.32)] bg-[color:rgba(52,211,153,0.15)] text-ui-green",
  info: "border-[color:rgba(74,158,255,0.32)] bg-[color:rgba(74,158,255,0.15)] text-ui-blue",
  muted: "border-ui-border bg-ui-surface text-ui-text-muted",
};

export function Badge({ tone = "muted", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-sm)] border px-2 py-1 text-[11px] font-semibold tracking-wide",
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}
