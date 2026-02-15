import type { Persona } from "@/types/domain";
import type { SliceSet } from "@/store/slices/slice-types";

type PersonaSliceState = {
  personaId: Persona["id"] | null;
};

export type PersonaSlice = {
  personaId: Persona["id"] | null;
  setPersona: (persona: Persona | null) => void;
  setPersonaById: (personaId: Persona["id"] | null) => void;
  clearPersona: () => void;
};

export const createPersonaSlice = <TState extends PersonaSliceState>(
  set: SliceSet<TState>,
): PersonaSlice => ({
  personaId: null,
  setPersona: (persona) => {
    set({ personaId: persona?.id ?? null } as Partial<TState>);
  },
  setPersonaById: (personaId) => {
    set({ personaId } as Partial<TState>);
  },
  clearPersona: () => {
    set({ personaId: null } as Partial<TState>);
  },
});
