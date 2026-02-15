import { INITIAL_CART_ITEMS } from "@/lib/mock-data";
import type { CartItem, Product } from "@/types/domain";
import type { SliceSet } from "@/store/slices/slice-types";

export type AddToCartInput = {
  productId: Product["id"];
  quantity: number;
  selectedColor?: string;
};

type CartSliceState = {
  cartItems: CartItem[];
};

export type CartSlice = {
  cartItems: CartItem[];
  addToCart: (input: AddToCartInput) => void;
  addProductToCart: (product: Product, quantity?: number, selectedColor?: string) => void;
  removeFromCart: (productId: Product["id"]) => void;
  setCartItemQuantity: (productId: Product["id"], quantity: number) => void;
  clearCart: () => void;
};

const sanitizeQuantity = (quantity: number): number => {
  if (!Number.isFinite(quantity)) {
    return 0;
  }

  return Math.max(0, Math.trunc(quantity));
};

export const createCartSlice = <TState extends CartSliceState>(set: SliceSet<TState>): CartSlice => ({
  cartItems: INITIAL_CART_ITEMS.map((item) => ({ ...item })),
  addToCart: ({ productId, quantity, selectedColor }) => {
    const normalizedQuantity = sanitizeQuantity(quantity);

    if (normalizedQuantity <= 0) {
      return;
    }

    set((state) => {
      const index = state.cartItems.findIndex((item) => item.productId === productId);

      if (index < 0) {
        return {
          cartItems: [...state.cartItems, { productId, quantity: normalizedQuantity, selectedColor }],
        } as Partial<TState>;
      }

      const nextItems = state.cartItems.map((item, currentIndex) => {
        if (currentIndex !== index) {
          return item;
        }

        return {
          ...item,
          quantity: item.quantity + normalizedQuantity,
          selectedColor: selectedColor ?? item.selectedColor,
        };
      });

      return { cartItems: nextItems } as Partial<TState>;
    });
  },
  addProductToCart: (product, quantity = 1, selectedColor) => {
    const normalizedQuantity = sanitizeQuantity(quantity);

    if (normalizedQuantity <= 0) {
      return;
    }

    set((state) => {
      const index = state.cartItems.findIndex((item) => item.productId === product.id);

      if (index < 0) {
        return {
          cartItems: [
            ...state.cartItems,
            { productId: product.id, quantity: normalizedQuantity, selectedColor },
          ],
        } as Partial<TState>;
      }

      const nextItems = state.cartItems.map((item, currentIndex) => {
        if (currentIndex !== index) {
          return item;
        }

        return {
          ...item,
          quantity: item.quantity + normalizedQuantity,
          selectedColor: selectedColor ?? item.selectedColor,
        };
      });

      return { cartItems: nextItems } as Partial<TState>;
    });
  },
  removeFromCart: (productId) => {
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.productId !== productId),
    }) as Partial<TState>);
  },
  setCartItemQuantity: (productId, quantity) => {
    const normalizedQuantity = sanitizeQuantity(quantity);

    set((state) => {
      if (normalizedQuantity <= 0) {
        return {
          cartItems: state.cartItems.filter((item) => item.productId !== productId),
        } as Partial<TState>;
      }

      return {
        cartItems: state.cartItems.map((item) =>
          item.productId === productId ? { ...item, quantity: normalizedQuantity } : item,
        ),
      } as Partial<TState>;
    });
  },
  clearCart: () => {
    set({ cartItems: [] as CartItem[] } as Partial<TState>);
  },
});
