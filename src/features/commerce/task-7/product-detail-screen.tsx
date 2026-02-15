"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Badge, Button, Chip, Surface } from "@/components/primitives";
import { AppShell, TopBar } from "@/components/shell";
import { PRODUCTS } from "@/lib/mock-data";
import { selectAddToCart, useAppStore } from "@/store";
import { formatRupiah } from "@/features/commerce/task-7/format-rupiah";

type ProductDetailScreenProps = {
  productId: number;
};

const PRODUCT_BY_ID = new Map(PRODUCTS.map((product) => [product.id, product]));

const COMPATIBILITY_ITEMS = ["PCD: 4x100", "Offset: ET42", "Ukuran Ban: 205/45 R17"];

export function ProductDetailScreen({ productId }: ProductDetailScreenProps) {
  const router = useRouter();
  const addToCart = useAppStore(selectAddToCart);
  const product = PRODUCT_BY_ID.get(productId) ?? null;
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const selectedColor = useMemo(() => {
    if (!product || product.colors.length === 0) {
      return undefined;
    }

    return product.colors[selectedColorIndex] ?? product.colors[0];
  }, [product, selectedColorIndex]);

  if (!product) {
    return (
      <AppShell topBar={<TopBar title="Detail Produk" subtitle="Produk tidak ditemukan" backHref="/home" />}>
        <div className="flex h-full flex-col justify-center gap-4 py-6">
          <Surface tone="muted" padding="lg" className="text-center">
            <p className="text-base font-semibold text-ui-text">Produk tidak ditemukan</p>
            <p className="mt-2 text-sm text-ui-text-muted">
              Produk dengan ID {productId} belum tersedia pada mock data.
            </p>
            <Link
              href="/home"
              className="mt-4 inline-flex rounded-[var(--radius-md)] border border-ui-border px-4 py-2 text-sm font-semibold text-ui-text-muted transition hover:border-ui-accent hover:text-ui-accent"
            >
              Kembali ke Home
            </Link>
          </Surface>
        </div>
      </AppShell>
    );
  }

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      quantity,
      selectedColor,
    });
    router.push("/home");
  };

  const handleBuyNow = () => {
    addToCart({
      productId: product.id,
      quantity,
      selectedColor,
    });
    router.push("/checkout");
  };

  return (
    <AppShell
      topBar={
        <TopBar
          title="Detail Produk"
          subtitle="Produk pilihan"
          backHref="/home"
          rightSlot={
            <Link
              href="/cart"
              aria-label="Keranjang"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] border border-ui-border bg-ui-card text-sm text-ui-text transition hover:bg-ui-card-hover"
            >
              🛒
            </Link>
          }
        />
      }
      contentClassName="flex-1 overflow-y-auto px-5 pb-44"
    >
      <div className="flex flex-col gap-4 py-4">
        <Surface tone="accent" padding="none" className="flex h-56 items-center justify-center">
          <span className="text-7xl">{product.emoji}</span>
        </Surface>

        <div className="flex flex-wrap gap-2">
          <Badge tone="accent">{product.badge}</Badge>
          {product.isCompatible ? <Badge tone="success">Kompatibel</Badge> : null}
          <Badge tone="info">AR Ready</Badge>
        </div>

        <Surface tone="base" padding="md">
          <p className="text-xl font-bold leading-tight text-ui-text">{product.name}</p>
          <p className="mt-1 text-xs text-ui-text-muted">
            {product.category} - SKU: AP-{product.id}0{product.id}2
          </p>
          <div className="mt-3 flex items-end justify-between gap-3">
            <p className="text-2xl font-extrabold text-ui-accent">{formatRupiah(product.price)}</p>
            <p className="text-xs text-ui-text-muted">
              ⭐ {product.rating} ({product.reviewCount} ulasan)
            </p>
          </div>
        </Surface>

        {product.colors.length > 0 ? (
          <Surface tone="base" padding="md" className="space-y-3">
            <p className="text-sm font-semibold text-ui-text">Pilih Warna</p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((color, index) => (
                <Chip
                  key={color}
                  isActive={selectedColorIndex === index}
                  onClick={() => setSelectedColorIndex(index)}
                >
                  {color}
                </Chip>
              ))}
            </div>
          </Surface>
        ) : null}

        <Link href="/ar">
          <Surface tone="muted" padding="md" className="flex items-center gap-3 transition hover:border-ui-blue">
            <span className="text-2xl">📱</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ui-text">Coba AR Try-On</p>
              <p className="text-xs text-ui-text-muted">Lihat langsung di mobil Anda dengan kamera</p>
            </div>
            <span className="text-lg text-ui-blue">→</span>
          </Surface>
        </Link>

        <Surface tone="base" padding="md">
          <p className="text-sm font-semibold text-ui-text">Kompatibilitas</p>
          <div className="mt-3 space-y-2">
            {COMPATIBILITY_ITEMS.map((item) => (
              <p key={item} className="text-xs text-ui-green">
                ✓ {item}
              </p>
            ))}
          </div>
        </Surface>

        <Surface tone="muted" padding="md" className="border-[color:rgba(167,139,250,0.3)] bg-[color:rgba(167,139,250,0.1)]">
          <p className="text-sm font-semibold text-ui-purple">Rekomendasi AI</p>
          <p className="mt-2 text-xs leading-relaxed text-ui-text-muted">
            Produk ini sangat cocok untuk mobil Anda. 87% pengguna dengan mobil serupa memberi rating di atas 4.5
            dan biasanya memasangkan item ini dengan LED DRL Strip.
          </p>
        </Surface>

        <Surface tone="base" padding="md" className="flex items-center justify-between">
          <span className="text-sm font-semibold text-ui-text">Jumlah</span>
          <div className="inline-flex items-center overflow-hidden rounded-[var(--radius-md)] border border-ui-border">
            <Button
              variant="ghost"
              size="sm"
              className="h-9 rounded-none border-0 px-3"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              aria-label="Kurangi jumlah"
            >
              -
            </Button>
            <span className="inline-flex h-9 min-w-10 items-center justify-center bg-ui-surface px-3 text-sm font-semibold text-ui-text">
              {quantity}
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="h-9 rounded-none border-0 px-3"
              onClick={() => setQuantity((current) => current + 1)}
              aria-label="Tambah jumlah"
            >
              +
            </Button>
          </div>
        </Surface>
      </div>

      <div className="fixed bottom-0 left-0 right-0 border-t border-ui-border bg-ui-surface px-5 pb-[calc(env(safe-area-inset-bottom)+1rem)] pt-3 md:left-1/2 md:w-full md:max-w-[430px] md:-translate-x-1/2 md:rounded-b-[34px]">
        <div className="flex gap-2">
          <Button variant="secondary" className="flex-1" onClick={handleAddToCart}>
            + Keranjang
          </Button>
          <Button variant="primary" className="flex-[1.2]" onClick={handleBuyNow}>
            Beli Sekarang
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
