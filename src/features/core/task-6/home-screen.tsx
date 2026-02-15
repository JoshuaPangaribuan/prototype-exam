"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Badge, Chip, Surface } from "@/components/primitives";
import { AppShell, BottomNav, type BottomNavItemId } from "@/components/shell";
import { CATEGORIES, PRODUCTS } from "@/lib/mock-data";
import {
  useAppStore,
  selectCartLineCount,
  selectNavigate,
  selectNavigateToProduct,
  selectPersona,
} from "@/store";
import { useSyncScreen } from "@/features/core/task-6/use-sync-screen";
import {
  formatPrice,
  getPersonaAiSuggestions,
  resolvePersona,
  ROUTE_BY_NAV_ITEM,
} from "@/features/core/task-6/utils";

export function HomeScreen() {
  const router = useRouter();
  const navigate = useAppStore(selectNavigate);
  const navigateToProduct = useAppStore(selectNavigateToProduct);
  const persona = resolvePersona(useAppStore(selectPersona));
  const cartCount = useAppStore(selectCartLineCount);

  const [activeCategoryId, setActiveCategoryId] = useState<(typeof CATEGORIES)[number]["id"]>("all");

  useSyncScreen("home");

  const filteredProducts = useMemo(() => {
    if (activeCategoryId === "all") {
      return PRODUCTS;
    }

    return PRODUCTS.filter((product) => product.category === activeCategoryId);
  }, [activeCategoryId]);

  const aiSuggestions = getPersonaAiSuggestions(persona.id);
  const compatibleCount = filteredProducts.filter((product) => product.isCompatible).length;

  const goTo = (screen: BottomNavItemId | "cart", href: string) => {
    navigate(screen);
    router.push(href);
  };

  const openProduct = (productId: number) => {
    const product = PRODUCTS.find((item) => item.id === productId);

    if (!product) {
      return;
    }

    navigateToProduct(product);
    router.push(`/product/${product.id}`);
  };

  return (
    <AppShell
      bottomNav={<BottomNav active="home" onNavigate={(item) => goTo(item, ROUTE_BY_NAV_ITEM[item])} />}
      contentClassName="px-5"
    >
      <section className="border-b border-ui-border pb-4 pt-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-ui-text-muted">
              Halo, {persona.name} {persona.icon}
            </p>
            <h1 className="text-xl font-bold tracking-tight text-ui-text">
              Auto<span className="text-ui-accent">Parts</span> AI
            </h1>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => goTo("ai", "/ai")}
              aria-label="Buka AI"
              className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[color:rgba(167,139,250,0.35)] bg-[color:rgba(167,139,250,0.18)] text-lg"
            >
              🤖
            </button>
            <button
              type="button"
              onClick={() => goTo("cart", "/cart")}
              aria-label="Buka keranjang"
              className="relative flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[color:rgba(255,107,44,0.35)] bg-[color:rgba(255,107,44,0.16)] text-lg"
            >
              🛒
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-ui-danger px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => goTo("search", "/search")}
          className="flex h-12 w-full items-center gap-2.5 rounded-[var(--radius-md)] border border-ui-border bg-ui-card px-4 text-left transition hover:bg-ui-card-hover"
        >
          <span className="text-base text-ui-text-dim">🔍</span>
          <span className="text-sm text-ui-text-dim">Cari part, aksesoris, velg...</span>
          <Badge tone="info" className="ml-auto">
            AI
          </Badge>
        </button>
      </section>

      <section className="space-y-4 pb-1 pt-4">
        <Surface tone="accent" padding="md" className="flex items-center gap-3">
          <div className="text-4xl">🚗</div>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-ui-text-muted">Mobil Anda</p>
            <p className="truncate text-sm font-semibold text-ui-text">{persona.car}</p>
            <p className="mt-1 text-xs text-ui-green">✓ {compatibleCount} produk kompatibel</p>
          </div>
          <button
            type="button"
            onClick={() => goTo("profile", "/profile")}
            className="rounded-[var(--radius-sm)] border border-[color:rgba(255,107,44,0.32)] bg-[color:rgba(255,107,44,0.18)] px-3 py-2 text-xs font-semibold text-ui-accent transition hover:bg-[color:rgba(255,107,44,0.24)]"
          >
            Ubah
          </button>
        </Surface>

        <div>
          <h2 className="mb-2 text-sm font-bold text-ui-text">🤖 Saran AI untuk Anda</h2>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {aiSuggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => goTo("ai", "/ai")}
                className="shrink-0 rounded-full border border-[color:rgba(167,139,250,0.35)] bg-[color:rgba(167,139,250,0.15)] px-3 py-2 text-xs font-semibold text-ui-purple"
              >
                ✨ {suggestion}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => goTo("ar", "/ar")}
          className="w-full rounded-[var(--radius-lg)] border border-[color:rgba(74,158,255,0.3)] bg-[linear-gradient(135deg,rgba(74,158,255,0.14),rgba(167,139,250,0.14))] px-4 py-5 text-center"
        >
          <p className="text-3xl">📱✨</p>
          <p className="mt-1 text-base font-bold text-ui-text">AR Try-On</p>
          <p className="mt-1 text-xs text-ui-text-muted">Lihat langsung aksesoris di mobil Anda dengan AR</p>
        </button>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((category) => (
            <Chip
              key={category.id}
              isActive={category.id === activeCategoryId}
              onClick={() => setActiveCategoryId(category.id)}
            >
              {category.icon} {category.label}
            </Chip>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 pb-2">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => openProduct(product.id)}
              className="overflow-hidden rounded-[var(--radius-lg)] border border-ui-border bg-ui-card text-left transition hover:border-ui-accent/60 hover:bg-ui-card-hover"
            >
              <div className="flex h-28 items-center justify-center bg-ui-surface text-[44px]">{product.emoji}</div>
              <div className="space-y-1.5 px-3 py-3">
                <div className="flex flex-wrap gap-1.5">
                  <Badge tone="accent" className="text-[9px]">
                    {product.badge}
                  </Badge>
                  {product.isCompatible ? (
                    <Badge tone="success" className="text-[9px]">
                      ✓ Cocok
                    </Badge>
                  ) : null}
                </div>
                <p className="line-clamp-2 text-xs font-semibold leading-4 text-ui-text">{product.name}</p>
                <p className="text-sm font-bold text-ui-accent">{formatPrice(product.price)}</p>
                <p className="text-[11px] text-[#fbbf24]">
                  ⭐ {product.rating} <span className="text-ui-text-dim">({product.reviewCount})</span>
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
