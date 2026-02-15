"use client";

import Link from "next/link";
import { Button, Surface } from "@/components/primitives";
import { AppShell, TopBar } from "@/components/shell";
import {
  selectCartLineItems,
  selectCartSubtotal,
  selectCartTotalQuantity,
  useAppStore,
} from "@/store";
import { formatRupiah } from "@/features/commerce/task-7/format-rupiah";

const CHECKOUT_STEPS = ["Alamat", "Pengiriman", "Bayar"];

const SHIPPING_OPTIONS = [
  { name: "Regular (3-5 hari)", price: "Gratis", active: true },
  { name: "Express (1-2 hari)", price: "Rp 25.000", active: false },
];

const PAYMENT_METHODS = ["BCA Virtual Account", "GoPay", "OVO", "COD"];

export function CheckoutScreen() {
  const lineItems = useAppStore(selectCartLineItems);
  const subtotal = useAppStore(selectCartSubtotal);
  const totalQuantity = useAppStore(selectCartTotalQuantity);

  return (
    <AppShell
      topBar={<TopBar title="Checkout" subtitle="Alamat, pengiriman, bayar" backHref="/cart" />}
      contentClassName="flex-1 overflow-y-auto px-5 pb-36"
    >
      <div className="flex flex-col gap-4 py-4">
        <div className="flex gap-2">
          {CHECKOUT_STEPS.map((step, index) => {
            const isActive = index === 0;
            return (
              <div key={step} className="flex-1">
                <div className={`h-1 rounded-full ${isActive ? "bg-ui-accent" : "bg-ui-border"}`} />
                <p
                  className={`mt-2 text-center text-[11px] font-semibold ${
                    isActive ? "text-ui-accent" : "text-ui-text-dim"
                  }`}
                >
                  {step}
                </p>
              </div>
            );
          })}
        </div>

        {lineItems.length === 0 ? (
          <Surface tone="muted" padding="lg" className="mt-8 text-center">
            <p className="text-base font-semibold text-ui-text">Belum ada item checkout</p>
            <p className="mt-2 text-sm text-ui-text-muted">Tambahkan produk dulu dari halaman keranjang.</p>
            <Link
              href="/cart"
              className="mt-4 inline-flex h-9 items-center justify-center rounded-[var(--radius-md)] border border-ui-accent bg-ui-accent px-3 text-xs font-semibold tracking-tight text-white shadow-[0_8px_24px_rgba(255,107,44,0.24)] transition hover:bg-ui-accent-soft"
            >
              Kembali ke Keranjang
            </Link>
          </Surface>
        ) : (
          <>
            <Surface tone="base" padding="md">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-bold text-ui-text">📍 Alamat Pengiriman</p>
                <button type="button" className="text-xs font-semibold text-ui-accent">
                  Ubah
                </button>
              </div>
              <p className="text-xs leading-relaxed text-ui-text-muted">
                Jl. Sudirman No. 123, Jakarta Selatan, DKI Jakarta 12190
              </p>
            </Surface>

            <Surface tone="base" padding="md" className="space-y-2">
              <p className="text-sm font-bold text-ui-text">🚚 Pengiriman</p>
              {SHIPPING_OPTIONS.map((option) => (
                <div key={option.name} className="flex items-center justify-between border-t border-ui-border pt-2 text-xs">
                  <p className="text-ui-text">{option.active ? "●" : "○"} {option.name}</p>
                  <p className={option.price === "Gratis" ? "font-semibold text-ui-green" : "text-ui-text-muted"}>
                    {option.price}
                  </p>
                </div>
              ))}
            </Surface>

            <Surface tone="base" padding="md" className="space-y-2">
              <p className="text-sm font-bold text-ui-text">💳 Metode Pembayaran</p>
              {PAYMENT_METHODS.map((method, index) => (
                <p
                  key={method}
                  className={`border-t border-ui-border pt-2 text-xs ${
                    index === 0 ? "font-semibold text-ui-accent" : "text-ui-text-muted"
                  }`}
                >
                  {index === 0 ? "●" : "○"} {method}
                </p>
              ))}
            </Surface>

            <Surface tone="muted" padding="md" className="space-y-2 border-[color:rgba(255,107,44,0.35)]">
              <div className="flex items-center justify-between text-sm text-ui-text-muted">
                <span>Total Item</span>
                <span>{totalQuantity}</span>
              </div>
              <div className="flex items-center justify-between text-base font-bold text-ui-text">
                <span>Total Bayar</span>
                <span className="text-ui-accent">{formatRupiah(subtotal)}</span>
              </div>
            </Surface>

            <Button variant="primary" className="w-full">
              Bayar Sekarang 🔒
            </Button>
          </>
        )}
      </div>
    </AppShell>
  );
}
