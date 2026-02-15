export { useAppStore } from "@/store/app-store";
export type { AppStore } from "@/store/app-store";

export {
  APP_SCREENS,
  resolveBackScreen,
  type AppScreen,
  type NavigationSlice,
} from "@/store/slices/navigation-slice";
export type { PersonaSlice } from "@/store/slices/persona-slice";
export type { SelectedProductSlice } from "@/store/slices/selected-product-slice";
export type { AddToCartInput, CartSlice } from "@/store/slices/cart-slice";
export type { AiConversationSlice } from "@/store/slices/ai-conversation-slice";

export {
  selectAddProductToCartAndNavigateHome,
  selectAddToCart,
  selectAppendAssistantMessage,
  selectAppendUserMessage,
  selectCartItems,
  selectCartLineCount,
  selectCartLineItems,
  selectRemoveFromCart,
  selectSetCartItemQuantity,
  selectCartSubtotal,
  selectCartTotalQuantity,
  selectChatMessages,
  selectGoBack,
  selectNavigate,
  selectNavigateToProduct,
  selectPersona,
  selectPersonaId,
  selectPrevScreen,
  selectResetMessages,
  selectSetScreen,
  selectScreen,
  selectSelectedProduct,
  selectSelectedProductId,
  selectSetPersona,
  selectSetSelectedProduct,
  makeSelectCartQuantityByProductId,
  type CartLineItem,
} from "@/store/selectors";
