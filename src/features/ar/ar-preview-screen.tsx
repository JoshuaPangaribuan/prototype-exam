"use client";

import { useEffect, useState } from "react";
import { Badge, Surface } from "@/components/primitives";
import { AppShell } from "@/components/shell/app-shell";
import { BottomNav } from "@/components/shell/bottom-nav";
import { TopBar } from "@/components/shell/top-bar";
import { PRODUCTS } from "@/lib/mock-data";
import { cn } from "@/lib/cn";

const SCAN_DURATION_MS = 2500;
const PREVIEW_PRODUCTS = PRODUCTS.slice(0, 4);

export function ArPreviewScreen() {
  const [selectedProductId, setSelectedProductId] = useState(
    PREVIEW_PRODUCTS[0]?.id ?? PRODUCTS[0].id,
  );
  const [scanning, setScanning] = useState(true);

  const selectedProduct =
    PREVIEW_PRODUCTS.find((candidate) => candidate.id === selectedProductId) ?? PREVIEW_PRODUCTS[0];

  useEffect(() => {
    const timer = setTimeout(() => {
      setScanning(false);
    }, SCAN_DURATION_MS);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <AppShell
      topBar={
        <TopBar
          title="AR Try-On"
          subtitle="Simulasi preview"
          badge="Mock AR"
          backHref="/home"
          rightSlot={
            <Badge tone={scanning ? "info" : "success"}>{scanning ? "Scanning" : "Terdeteksi"}</Badge>
          }
        />
      }
      bottomNav={<BottomNav active="ar" />}
      contentClassName="flex px-5 pb-4"
    >
      <div className="flex h-full w-full flex-col gap-3 py-4">
        <Surface
          tone="muted"
          padding="lg"
          className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_20%,rgba(74,158,255,0.16),transparent_55%),linear-gradient(180deg,#18182a_0%,#0b0b12_100%)]"
        >
          <div
            className="flex w-full max-w-[260px] flex-col items-center gap-3 rounded-[18px] border border-[color:rgba(255,255,255,0.12)] bg-[color:rgba(12,12,18,0.55)] px-4 py-5"
            role="status"
            aria-live="polite"
          >
            <span className="text-6xl" aria-hidden>
              🚗
            </span>

            {scanning ? (
              <>
                <span className="h-14 w-14 rounded-full border-[3px] border-ui-blue border-t-transparent animate-spin" />
                <p className="text-sm font-semibold text-ui-blue">Mendeteksi mobil...</p>
              </>
            ) : (
              <>
                <p className="text-sm font-semibold text-ui-green">Mobil terdeteksi!</p>
                <p className="text-center text-xs text-ui-text-muted">Tap produk di bawah untuk preview</p>
                <span className="absolute top-[34%] inline-flex h-20 w-20 items-center justify-center rounded-full border-2 border-dashed border-[color:rgba(52,211,153,0.5)] bg-[color:rgba(52,211,153,0.08)] text-3xl">
                  {selectedProduct?.emoji ?? "🛞"}
                </span>
              </>
            )}
          </div>
        </Surface>

        <Surface tone="base" padding="md" className="space-y-3">
          <p className="text-sm font-semibold text-ui-text">Pilih Produk untuk Preview</p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {PREVIEW_PRODUCTS.map((product) => {
              const isActive = product.id === selectedProduct?.id;

              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedProductId(product.id)}
                  className={cn(
                    "w-[78px] shrink-0 rounded-[var(--radius-md)] border p-2 text-center transition",
                    isActive
                      ? "border-ui-accent bg-[color:rgba(255,107,44,0.14)]"
                      : "border-ui-border bg-ui-surface hover:border-ui-accent/60",
                  )}
                >
                  <span className="mx-auto mb-1 flex h-12 w-12 items-center justify-center rounded-[10px] border border-ui-border bg-ui-card text-2xl">
                    {product.emoji}
                  </span>
                  <span className="block text-[10px] leading-tight text-ui-text-muted">
                    {product.name.split(" ").slice(0, 2).join(" ")}
                  </span>
                </button>
              );
            })}
          </div>
        </Surface>
      </div>
    </AppShell>
  );
}
