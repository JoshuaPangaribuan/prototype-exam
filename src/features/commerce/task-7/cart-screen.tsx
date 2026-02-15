"use client";

import Link from "next/link";
import { Button, Surface } from "@/components/primitives";
import { AppShell, TopBar } from "@/components/shell";
import {
  selectSetCartItemQuantity,
  selectRemoveFromCart,
  selectCartLineItems,
  selectCartSubtotal,
  selectCartTotalQuantity,
  useAppStore,
} from "@/store";
import { formatRupiah } from "@/features/commerce/task-7/format-rupiah";

export function CartScreen() {
  const lineItems = useAppStore(selectCartLineItems);
  const subtotal = useAppStore(selectCartSubtotal);
  const totalQuantity = useAppStore(selectCartTotalQuantity);
  const setCartItemQuantity = useAppStore(selectSetCartItemQuantity);
  const removeFromCart = useAppStore(selectRemoveFromCart);

  return (
    <AppShell
      topBar={<TopBar title={`Keranjang (${lineItems.length})`} subtitle="Ringkasan belanja" backHref="/home" />}
      contentClassName="flex-1 overflow-y-auto px-5 pb-36"
    >
      <div className="flex flex-col gap-4 py-4">
        {lineItems.length === 0 ? (
          <Surface tone="muted" padding="lg" className="mt-10 text-center">
            <p className="text-5xl">🛒</p>
            <p className="mt-3 text-base font-semibold text-ui-text">Keranjang kosong</p>
            <Link
              href="/home"
              className="mt-4 inline-flex h-9 items-center justify-center rounded-[var(--radius-md)] border border-ui-accent bg-ui-accent px-3 text-xs font-semibold tracking-tight text-white shadow-[0_8px_24px_rgba(255,107,44,0.24)] transition hover:bg-ui-accent-soft"
            >
              Mulai Belanja
            </Link>
          </Surface>
        ) : (
          <>
            <div className="space-y-3">
              {lineItems.map((item) => {
                if (!item.product) {
                  return null;
                }

                const lineTotal = item.product.price * item.quantity;

                return (
                  <Surface key={item.productId} tone="base" padding="md" className="space-y-3">
                    <div className="flex gap-3">
                      <div className="inline-flex h-14 w-14 items-center justify-center rounded-[var(--radius-md)] border border-ui-border bg-ui-surface text-3xl">
                        {item.product.emoji}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-ui-text">{item.product.name}</p>
                        <p className="mt-1 text-xs text-ui-text-muted">
                          Qty: {item.quantity}
                          {item.selectedColor ? ` - ${item.selectedColor}` : ""}
                        </p>
                        <p className="mt-1 text-sm font-bold text-ui-accent">{formatRupiah(lineTotal)}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center overflow-hidden rounded-[var(--radius-md)] border border-ui-border">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-9 rounded-none border-0 px-3"
                          onClick={() => setCartItemQuantity(item.productId, item.quantity - 1)}
                          aria-label="Kurangi qty"
                        >
                          -
                        </Button>
                        <span className="inline-flex h-9 min-w-10 items-center justify-center bg-ui-surface px-3 text-sm font-semibold text-ui-text">
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-9 rounded-none border-0 px-3"
                          onClick={() => setCartItemQuantity(item.productId, item.quantity + 1)}
                          aria-label="Tambah qty"
                        >
                          +
                        </Button>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => removeFromCart(item.productId)}>
                        Hapus
                      </Button>
                    </div>
                  </Surface>
                );
              })}
            </div>

            <Surface tone="base" padding="md" className="space-y-2">
              <div className="flex items-center justify-between text-sm text-ui-text-muted">
                <span>Subtotal</span>
                <span>{formatRupiah(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-ui-text-muted">
                <span>Total Qty</span>
                <span>{totalQuantity}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-ui-text-muted">
                <span>Ongkir</span>
                <span className="font-semibold text-ui-green">Gratis</span>
              </div>
              <div className="mt-1 flex items-center justify-between border-t border-ui-border pt-2 text-base font-bold text-ui-text">
                <span>Total</span>
                <span className="text-ui-accent">{formatRupiah(subtotal)}</span>
              </div>
            </Surface>

            <Link
              href="/checkout"
              className="inline-flex h-11 w-full items-center justify-center rounded-[var(--radius-md)] border border-ui-accent bg-ui-accent px-4 text-sm font-semibold tracking-tight text-white shadow-[0_8px_24px_rgba(255,107,44,0.24)] transition hover:bg-ui-accent-soft"
            >
              Checkout →
            </Link>
          </>
        )}
      </div>
    </AppShell>
  );
}
