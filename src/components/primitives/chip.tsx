import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  isActive?: boolean;
};

export function Chip({ isActive = false, className, type = "button", ...props }: ChipProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition",
        isActive
          ? "border-ui-accent bg-ui-accent text-white"
          : "border-ui-border bg-ui-card text-ui-text-muted hover:border-ui-accent/70 hover:text-ui-text",
        className,
      )}
      {...props}
    />
  );
}
