import type { BottomNavItemId } from "@/components/shell";
import { PERSONAS } from "@/lib/mock-data";
import type { Persona } from "@/types/domain";

export const POPULAR_SEARCHES = ["Velg R17", "Cat Mobil", "LED DRL", "Brake Pad", "Spoiler", "Dashcam"];

export const ROUTE_BY_NAV_ITEM: Record<BottomNavItemId, string> = {
  home: "/home",
  search: "/search",
  ar: "/ar",
  ai: "/ai",
  profile: "/profile",
};

export const formatPrice = (value: number): string => `Rp ${value.toLocaleString("id-ID")}`;

export const resolvePersona = (persona: Persona | null): Persona => persona ?? PERSONAS[0];

export const getPersonaAiSuggestions = (personaId: Persona["id"]): string[] => {
  if (personaId === "grace") {
    return ["Interior Rapi & Nyaman", "Aksesoris Pemula", "Safety First"];
  }

  if (personaId === "fahri") {
    return ["Fast Restock", "Brake Parts", "Filter & Oil"];
  }

  if (personaId === "wilson") {
    return ["Interior RGB", "Color Match", "Trending Style"];
  }

  return ["Performance Upgrade", "Velg Populer", "Body Kit"];
};
