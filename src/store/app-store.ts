"use client";

import { create } from "zustand";
import type { Product } from "@/types/domain";
import { createAiConversationSlice, type AiConversationSlice } from "@/store/slices/ai-conversation-slice";
import { createCartSlice, type CartSlice } from "@/store/slices/cart-slice";
import { createNavigationSlice, type NavigationSlice } from "@/store/slices/navigation-slice";
import { createPersonaSlice, type PersonaSlice } from "@/store/slices/persona-slice";
import {
  createSelectedProductSlice,
  type SelectedProductSlice,
} from "@/store/slices/selected-product-slice";

export type AppStore = NavigationSlice &
  PersonaSlice &
  SelectedProductSlice &
  CartSlice &
  AiConversationSlice & {
    addProductToCartAndNavigateHome: (
      product: Product,
      quantity?: number,
      selectedColor?: string,
    ) => void;
  };

export const useAppStore = create<AppStore>()((set, get) => ({
  ...createSelectedProductSlice(set),
  ...createPersonaSlice(set),
  ...createCartSlice(set),
  ...createAiConversationSlice(set),
  ...createNavigationSlice(set, get),
  addProductToCartAndNavigateHome: (product, quantity = 1, selectedColor) => {
    get().addProductToCart(product, quantity, selectedColor);
    set({ screen: "home" });
  },
}));
