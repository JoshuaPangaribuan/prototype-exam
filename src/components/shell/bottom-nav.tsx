import Link from "next/link";
import { cn } from "@/lib/cn";

export type BottomNavItemId = "home" | "search" | "ar" | "ai" | "profile";

type BottomNavProps = {
  active?: BottomNavItemId;
  onNavigate?: (item: BottomNavItemId) => void;
};

const NAV_ITEMS: Array<{
  id: BottomNavItemId;
  href: string;
  icon: string;
  label: string;
}> = [
  { id: "home", href: "/home", icon: "🏠", label: "Home" },
  { id: "search", href: "/search", icon: "🔍", label: "Cari" },
  { id: "ar", href: "/ar", icon: "📱", label: "AR" },
  { id: "ai", href: "/ai", icon: "🤖", label: "AI" },
  { id: "profile", href: "/profile", icon: "👤", label: "Profil" },
];

export function BottomNav({ active, onNavigate }: BottomNavProps) {
  return (
    <nav
      aria-label="Navigasi utama"
      className="border-t border-ui-border bg-ui-surface px-2 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-2"
    >
      <ul className="grid grid-cols-5 gap-1">
        {NAV_ITEMS.map((item) => {
          const isActive = active === item.id;
          const className = cn(
            "flex min-h-12 w-full flex-col items-center justify-center rounded-[var(--radius-md)] border text-[11px] font-medium transition",
            isActive
              ? "border-ui-accent bg-[color:rgba(255,107,44,0.15)] text-ui-accent"
              : "border-transparent text-ui-text-dim hover:border-ui-border hover:bg-ui-card hover:text-ui-text",
          );

          return (
            <li key={item.id}>
              {onNavigate ? (
                <button
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={className}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="text-base leading-none">{item.icon}</span>
                  <span className="mt-1 leading-none">{item.label}</span>
                </button>
              ) : (
                <Link href={item.href} className={className} aria-current={isActive ? "page" : undefined}>
                  <span className="text-base leading-none">{item.icon}</span>
                  <span className="mt-1 leading-none">{item.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
