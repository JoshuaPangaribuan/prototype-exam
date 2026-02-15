"use client";

import { useEffect } from "react";
import { useAppStore, selectSetScreen, type AppScreen } from "@/store";

export function useSyncScreen(screen: AppScreen) {
  const setScreen = useAppStore(selectSetScreen);

  useEffect(() => {
    setScreen(screen);
  }, [screen, setScreen]);
}
