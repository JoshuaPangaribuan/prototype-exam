import { PERSONAS, PRODUCTS } from "@/lib/mock-data";
import type { CartItem, Persona, Product } from "@/types/domain";
import type { AppStore } from "@/store/app-store";

const PRODUCT_BY_ID = new Map<Product["id"], Product>(PRODUCTS.map((product) => [product.id, product]));
const PERSONA_BY_ID = new Map<Persona["id"], Persona>(PERSONAS.map((persona) => [persona.id, persona]));

export type CartLineItem = CartItem & {
  product: Product | null;
};

let cachedCartItems: AppStore["cartItems"] | null = null;
let cachedCartLineItems: CartLineItem[] = [];

export const selectScreen = (state: AppStore) => state.screen;

export const selectPrevScreen = (state: AppStore) => state.prevScreen;

export const selectNavigate = (state: AppStore) => state.navigate;

export const selectSetScreen = (state: AppStore) => state.setScreen;

export const selectNavigateToProduct = (state: AppStore) => state.navigateToProduct;

export const selectGoBack = (state: AppStore) => state.goBack;

export const selectPersonaId = (state: AppStore) => state.personaId;

export const selectPersona = (state: AppStore): Persona | null => {
  const personaId = state.personaId;

  if (!personaId) {
    return null;
  }

  return PERSONA_BY_ID.get(personaId) ?? null;
};

export const selectSetPersona = (state: AppStore) => state.setPersona;

export const selectSelectedProductId = (state: AppStore) => state.selectedProductId;

export const selectSelectedProduct = (state: AppStore): Product | null => {
  const productId = state.selectedProductId;

  if (productId === null) {
    return null;
  }

  return PRODUCT_BY_ID.get(productId) ?? null;
};

export const selectSetSelectedProduct = (state: AppStore) => state.setSelectedProduct;

export const selectCartItems = (state: AppStore) => state.cartItems;

export const selectCartLineCount = (state: AppStore) => state.cartItems.length;

export const selectCartTotalQuantity = (state: AppStore) =>
  state.cartItems.reduce((total, item) => total + item.quantity, 0);

export const selectCartSubtotal = (state: AppStore) =>
  state.cartItems.reduce((subtotal, item) => {
    const product = PRODUCT_BY_ID.get(item.productId);
    return subtotal + (product ? product.price * item.quantity : 0);
  }, 0);

export const selectCartLineItems = (state: AppStore): CartLineItem[] => {
  if (state.cartItems === cachedCartItems) {
    return cachedCartLineItems;
  }

  cachedCartItems = state.cartItems;
  cachedCartLineItems = state.cartItems.map((item) => ({
    ...item,
    product: PRODUCT_BY_ID.get(item.productId) ?? null,
  }));

  return cachedCartLineItems;
};

export const makeSelectCartQuantityByProductId =
  (productId: Product["id"]) =>
  (state: AppStore): number => {
    const item = state.cartItems.find((candidate) => candidate.productId === productId);
    return item?.quantity ?? 0;
  };

export const selectAddToCart = (state: AppStore) => state.addToCart;

export const selectSetCartItemQuantity = (state: AppStore) => state.setCartItemQuantity;

export const selectRemoveFromCart = (state: AppStore) => state.removeFromCart;

export const selectAddProductToCartAndNavigateHome =
  (state: AppStore) => state.addProductToCartAndNavigateHome;

export const selectChatMessages = (state: AppStore) => state.chatMessages;

export const selectAppendUserMessage = (state: AppStore) => state.appendUserMessage;

export const selectAppendAssistantMessage = (state: AppStore) => state.appendAssistantMessage;

export const selectResetMessages = (state: AppStore) => state.resetMessages;
