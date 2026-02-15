import type { Product } from "@/types/domain";
import type { SliceSet } from "@/store/slices/slice-types";

type SelectedProductSliceState = {
  selectedProductId: Product["id"] | null;
};

export type SelectedProductSlice = {
  selectedProductId: Product["id"] | null;
  setSelectedProductId: (productId: Product["id"] | null) => void;
  setSelectedProduct: (product: Product | null) => void;
  clearSelectedProduct: () => void;
};

export const createSelectedProductSlice = <TState extends SelectedProductSliceState>(
  set: SliceSet<TState>,
): SelectedProductSlice => ({
  selectedProductId: null,
  setSelectedProductId: (productId) => {
    set({ selectedProductId: productId } as Partial<TState>);
  },
  setSelectedProduct: (product) => {
    set({ selectedProductId: product?.id ?? null } as Partial<TState>);
  },
  clearSelectedProduct: () => {
    set({ selectedProductId: null } as Partial<TState>);
  },
});
