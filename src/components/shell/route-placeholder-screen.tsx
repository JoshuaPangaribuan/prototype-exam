import Link from "next/link";
import { Badge, Button, Chip, Surface } from "@/components/primitives";
import { AppShell } from "@/components/shell/app-shell";
import { BottomNav, type BottomNavItemId } from "@/components/shell/bottom-nav";
import { TopBar } from "@/components/shell/top-bar";

type RoutePlaceholderScreenProps = {
  title: string;
  subtitle: string;
  routeLabel: string;
  description: string;
  badge: string;
  backHref?: string;
  activeNav?: BottomNavItemId;
  showBottomNav?: boolean;
};

export function RoutePlaceholderScreen({
  title,
  subtitle,
  routeLabel,
  description,
  badge,
  backHref,
  activeNav,
  showBottomNav = true,
}: RoutePlaceholderScreenProps) {
  return (
    <AppShell
      topBar={<TopBar title={title} subtitle={subtitle} badge={badge} backHref={backHref} />}
      bottomNav={showBottomNav ? <BottomNav active={activeNav} /> : undefined}
    >
      <div className="flex h-full flex-col gap-4 py-4">
        <Surface tone="accent" padding="lg">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ui-accent">{routeLabel}</p>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-ui-text">Fondasi screen siap dipakai</h2>
          <p className="mt-2 text-sm leading-relaxed text-ui-text-muted">{description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge tone="accent">Shared Shell</Badge>
            <Badge tone="info">Composable Primitives</Badge>
            <Badge tone="success">Task 5 Baseline</Badge>
          </div>
        </Surface>

        <Surface tone="base" padding="md" className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ui-text-muted">
            Reusable building blocks
          </p>
          <div className="flex flex-wrap gap-2">
            <Chip isActive>Surface</Chip>
            <Chip isActive={false}>Button Variants</Chip>
            <Chip isActive={false}>Badge + Chip</Chip>
            <Chip isActive={false}>Top Bar</Chip>
            <Chip isActive={false}>Bottom Nav</Chip>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <Button variant="primary" className="w-full" disabled>
              CTA Utama
            </Button>
            <Button variant="secondary" className="w-full" disabled>
              Aksi Kedua
            </Button>
          </div>
        </Surface>

        <Surface tone="muted" padding="md" className="mt-auto">
          <p className="text-sm text-ui-text-muted">Task 6-8 akan mengisi konten dinamis di atas fondasi ini.</p>
          <Link
            href="/home"
            className="mt-3 inline-flex rounded-[var(--radius-sm)] border border-ui-border px-3 py-1.5 text-xs font-semibold text-ui-text-muted transition hover:border-ui-accent hover:text-ui-accent"
          >
            Lihat shell di Home
          </Link>
        </Surface>
      </div>
    </AppShell>
  );
}
