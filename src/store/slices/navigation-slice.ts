import type { Product } from "@/types/domain";
import type { SliceGet, SliceSet } from "@/store/slices/slice-types";

export const APP_SCREENS = [
  "splash",
  "onboarding",
  "persona",
  "home",
  "product",
  "ar",
  "ai",
  "cart",
  "checkout",
  "search",
  "profile",
] as const;

export type AppScreen = (typeof APP_SCREENS)[number];

type NavigationSliceState = {
  screen: AppScreen;
  prevScreen: AppScreen;
  selectedProductId: Product["id"] | null;
};

export type NavigationSlice = {
  screen: AppScreen;
  prevScreen: AppScreen;
  setScreen: (screen: AppScreen) => void;
  navigate: (target: AppScreen) => void;
  navigateToProduct: (product: Product) => void;
  goBack: () => void;
};

export const resolveBackScreen = (screen: AppScreen): AppScreen => {
  if (screen === "checkout") {
    return "cart";
  }

  if (screen === "product") {
    return "home";
  }

  return "home";
};

export const createNavigationSlice = <TState extends NavigationSliceState>(
  set: SliceSet<TState>,
  get: SliceGet<TState>,
): NavigationSlice => ({
  screen: "splash",
  prevScreen: "home",
  setScreen: (screen) => {
    set({ screen } as Partial<TState>);
  },
  navigate: (target) => {
    set((state) => ({
      prevScreen: state.screen,
      screen: target,
    }) as Partial<TState>);
  },
  navigateToProduct: (product) => {
    set((state) => ({
      prevScreen: state.screen,
      screen: "product",
      selectedProductId: product.id,
    }) as Partial<TState>);
  },
  goBack: () => {
    const destination = resolveBackScreen(get().screen);
    set({ screen: destination } as Partial<TState>);
  },
});
