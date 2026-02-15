"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Surface } from "@/components/primitives";
import { AppShell } from "@/components/shell";
import { PERSONAS } from "@/lib/mock-data";
import { useAppStore, selectNavigate, selectSetPersona } from "@/store";
import { useSyncScreen } from "@/features/core/task-6/use-sync-screen";

export function PersonaScreen() {
  const router = useRouter();
  const navigate = useAppStore(selectNavigate);
  const setPersona = useAppStore(selectSetPersona);
  const [selectedPersonaId, setSelectedPersonaId] = useState<string | null>(null);

  useSyncScreen("persona");

  const handleContinue = () => {
    if (!selectedPersonaId) {
      return;
    }

    const selectedPersona = PERSONAS.find((persona) => persona.id === selectedPersonaId);

    if (!selectedPersona) {
      return;
    }

    setPersona(selectedPersona);
    navigate("home");
    router.push("/home");
  };

  return (
    <AppShell contentClassName="px-5 pb-7">
      <div className="flex h-full flex-col pt-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ui-accent">Setup Profil</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-ui-text">Pilih Profil Anda</h1>
        <p className="mt-1 text-sm text-ui-text-muted">
          Kami menyesuaikan pengalaman berdasarkan kebutuhan Anda
        </p>

        <div className="mt-5 flex flex-1 flex-col gap-2.5 overflow-y-auto pr-0.5">
          {PERSONAS.map((persona) => {
            const isSelected = selectedPersonaId === persona.id;

            return (
              <button
                key={persona.id}
                type="button"
                onClick={() => setSelectedPersonaId(persona.id)}
                className="w-full text-left"
              >
                <Surface
                  padding="md"
                  className={isSelected ? "border-ui-accent bg-ui-card-hover shadow-[0_0_22px_rgba(255,107,44,0.22)]" : undefined}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={isSelected
                        ? "flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-[color:rgba(255,107,44,0.2)] text-2xl"
                        : "flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-ui-surface text-2xl"}
                    >
                      {persona.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ui-text">{persona.name}</p>
                      <p className="truncate text-xs text-ui-text-muted">
                        {persona.car} - {persona.type}
                      </p>
                    </div>
                    <span
                      className={isSelected
                        ? "flex h-6 w-6 items-center justify-center rounded-full border-2 border-ui-accent"
                        : "flex h-6 w-6 items-center justify-center rounded-full border-2 border-ui-border"}
                      aria-hidden
                    >
                      {isSelected ? <span className="h-3 w-3 rounded-full bg-ui-accent" /> : null}
                    </span>
                  </div>
                </Surface>
              </button>
            );
          })}
        </div>

        <Button
          className="mt-4 h-12 w-full"
          disabled={!selectedPersonaId}
          onClick={handleContinue}
        >
          Lanjutkan
        </Button>
      </div>
    </AppShell>
  );
}
