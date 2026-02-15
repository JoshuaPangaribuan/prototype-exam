"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { PRODUCTS } from "@/lib/mock-data";
import { useAppStore, selectNavigate, selectNavigateToProduct } from "@/store";
import { useSyncScreen } from "@/features/core/task-6/use-sync-screen";
import { formatPrice, POPULAR_SEARCHES } from "@/features/core/task-6/utils";

export function SearchScreen() {
  const router = useRouter();
  const navigate = useAppStore(selectNavigate);
  const navigateToProduct = useAppStore(selectNavigateToProduct);
  const [query, setQuery] = useState("");

  useSyncScreen("search");

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return [];
    }

    return PRODUCTS.filter((product) => {
      return (
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query]);

  const backToHome = () => {
    navigate("home");
    router.push("/home");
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
    <div className="h-dvh overflow-hidden px-0 md:h-auto md:min-h-screen md:overflow-visible md:px-6 md:py-8">
      <div className="mx-auto flex h-full min-h-0 w-full max-w-[430px] flex-col overflow-hidden bg-ui-bg [&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-ui-accent [&_a:focus-visible]:shadow-[0_0_0_4px_rgba(255,107,44,0.22)] [&_button:focus-visible]:outline [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-2 [&_button:focus-visible]:outline-ui-accent [&_button:focus-visible]:shadow-[0_0_0_4px_rgba(255,107,44,0.22)] [&_input:focus-visible]:outline [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-ui-accent [&_input:focus-visible]:shadow-[0_0_0_4px_rgba(255,107,44,0.22)] md:h-[812px] md:rounded-[34px] md:border md:border-ui-border md:shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
        <header className="flex items-center gap-2.5 px-5 pb-3 pt-[calc(env(safe-area-inset-top)+1rem)]">
          <button
            type="button"
            onClick={backToHome}
            aria-label="Kembali"
            className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-ui-border bg-ui-card text-sm text-ui-text"
          >
            ←
          </button>
          <div className="flex h-11 flex-1 items-center gap-2 rounded-[var(--radius-md)] border border-[color:rgba(255,107,44,0.35)] bg-ui-card px-3">
            <span className="text-sm">🔍</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari part, aksesoris..."
              aria-label="Cari part atau aksesoris"
              className="h-full flex-1 bg-transparent text-sm text-ui-text outline-none placeholder:text-ui-text-dim focus:border-ui-accent"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-sm text-ui-text-dim"
                aria-label="Hapus pencarian"
              >
                ✕
              </button>
            ) : null}
          </div>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-8 pt-2">
          {!query ? (
            <>
              <h1 className="mb-2.5 text-sm font-semibold text-ui-text-muted">🔥 Pencarian Populer</h1>
              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-ui-border bg-ui-card px-3 py-1.5 text-xs text-ui-text-muted transition hover:border-ui-accent/60 hover:text-ui-text"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <h2 className="mb-2.5 mt-6 text-sm font-semibold text-ui-text-muted">🤖 AI Suggestions</h2>
              <div className="rounded-[var(--radius-md)] border border-[color:rgba(167,139,250,0.3)] bg-[color:rgba(167,139,250,0.1)] p-3 text-xs leading-relaxed text-ui-purple">
                Berdasarkan mobil Anda, coba cari: &quot;Velg CE28 R17&quot; atau &quot;LED Interior Ambient&quot;
              </div>
            </>
          ) : null}

          {query ? (
            <div>
              {filteredProducts.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => openProduct(product.id)}
                  className="flex w-full items-center gap-3 border-b border-ui-border py-3 text-left"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-ui-card text-2xl">
                    {product.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ui-text">{product.name}</p>
                    <p className="text-xs font-bold text-ui-accent">{formatPrice(product.price)}</p>
                  </div>
                  {product.isCompatible ? (
                    <span className="text-[10px] font-semibold text-ui-green">✓ Cocok</span>
                  ) : null}
                </button>
              ))}

              {filteredProducts.length === 0 ? (
                <p className="pt-10 text-center text-sm text-ui-text-dim">Produk tidak ditemukan</p>
              ) : null}
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
}
