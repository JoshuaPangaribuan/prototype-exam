import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/primitives";
import { cn } from "@/lib/cn";

type TopBarProps = {
  title: string;
  subtitle?: string;
  badge?: string;
  backHref?: string;
  rightSlot?: ReactNode;
  className?: string;
};

export function TopBar({
  title,
  subtitle,
  badge,
  backHref,
  rightSlot,
  className,
}: TopBarProps) {
  return (
    <header
      className={cn(
        "border-b border-ui-border bg-gradient-to-b from-ui-surface to-ui-bg px-5 pb-4 pt-[calc(env(safe-area-inset-top)+1rem)]",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        {backHref ? (
          <Link
            href={backHref}
            aria-label="Kembali"
            className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-ui-border bg-ui-card text-sm text-ui-text transition hover:bg-ui-card-hover"
          >
            ←
          </Link>
        ) : null}
        <div className="min-w-0 flex-1">
          {subtitle ? (
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-ui-text-muted">
              {subtitle}
            </p>
          ) : null}
          <h1 className="truncate text-base font-bold tracking-tight text-ui-text">{title}</h1>
          {badge ? (
            <Badge tone="accent" className="mt-2">
              {badge}
            </Badge>
          ) : null}
        </div>
        {rightSlot ? <div className="pt-0.5">{rightSlot}</div> : null}
      </div>
    </header>
  );
}
