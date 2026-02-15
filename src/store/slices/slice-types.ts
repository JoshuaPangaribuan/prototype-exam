import type { StoreApi } from "zustand";

export type SliceSet<TState> = StoreApi<TState>["setState"];

export type SliceGet<TState> = StoreApi<TState>["getState"];
