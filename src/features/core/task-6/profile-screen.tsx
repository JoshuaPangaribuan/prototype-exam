"use client";

import { useRouter } from "next/navigation";
import { AppShell, BottomNav } from "@/components/shell";
import { Surface } from "@/components/primitives";
import { useAppStore, selectNavigate, selectPersona } from "@/store";
import { useSyncScreen } from "@/features/core/task-6/use-sync-screen";
import { resolvePersona, ROUTE_BY_NAV_ITEM } from "@/features/core/task-6/utils";

const PROFILE_MENU_ITEMS = [
  { icon: "🚗", label: "Data Mobil Saya", descriptionKey: "car" as const },
  { icon: "📦", label: "Pesanan Saya", description: "2 aktif" },
  { icon: "❤️", label: "Wishlist", description: "5 produk" },
  { icon: "🤖", label: "Riwayat AI Chat", description: "3 percakapan" },
  { icon: "📱", label: "AR Try-On History", description: "8 preview" },
  { icon: "⚙️", label: "Pengaturan" },
  { icon: "❓", label: "Bantuan" },
];

export function ProfileScreen() {
  const router = useRouter();
  const navigate = useAppStore(selectNavigate);
  const persona = resolvePersona(useAppStore(selectPersona));

  useSyncScreen("profile");

  return (
    <AppShell
      contentClassName="px-5"
      bottomNav={
        <BottomNav
          active="profile"
          onNavigate={(item) => {
            if (item !== "home") {
              return;
            }

            navigate("home");
            router.push(ROUTE_BY_NAV_ITEM.home);
          }}
        />
      }
    >
      <section className="-mx-5 bg-[linear-gradient(180deg,rgba(255,107,44,0.14),var(--ui-bg))] px-5 pb-5 pt-7 text-center">
        <div className="mx-auto mb-3 flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-[color:rgba(255,107,44,0.4)] bg-ui-card text-4xl">
          {persona.icon}
        </div>
        <p className="text-xl font-bold tracking-tight text-ui-text">{persona.name}</p>
        <p className="mt-1 text-xs text-ui-text-muted">
          {persona.type} - {persona.car}
        </p>
      </section>

      <section className="pb-2 pt-2">
        {PROFILE_MENU_ITEMS.map((item) => {
          const description = item.descriptionKey === "car" ? persona.car : item.description;

          return (
            <button key={item.label} type="button" className="w-full border-b border-ui-border py-2.5 text-left">
              <div className="flex items-center gap-3">
                <Surface padding="none" className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-ui-card text-lg">
                  {item.icon}
                </Surface>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-ui-text">{item.label}</p>
                  {description ? <p className="truncate text-xs text-ui-text-muted">{description}</p> : null}
                </div>
                <span className="text-sm text-ui-text-dim">›</span>
              </div>
            </button>
          );
        })}
      </section>
    </AppShell>
  );
}
