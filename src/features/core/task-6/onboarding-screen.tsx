"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/shell";
import { useAppStore, selectNavigate } from "@/store";
import { useSyncScreen } from "@/features/core/task-6/use-sync-screen";

type OnboardingStep = {
  icon: string;
  title: string;
  description: string;
  accent: string;
  glow: string;
};

const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    icon: "🔍",
    title: "Cari Part yang Tepat",
    description:
      "Input data mobil Anda, sistem otomatis filter part yang kompatibel. Tidak ada lagi salah beli!",
    accent: "var(--ui-blue)",
    glow: "rgba(74,158,255,0.38)",
  },
  {
    icon: "📱",
    title: "AR Try-On Preview",
    description:
      "Lihat langsung tampilan velg, cat, dan aksesoris di mobil Anda lewat kamera. Powered by AI.",
    accent: "var(--ui-accent)",
    glow: "rgba(255,107,44,0.4)",
  },
  {
    icon: "🤖",
    title: "Rekomendasi AI Cerdas",
    description:
      "Dapatkan saran produk berdasarkan mobil, gaya, dan budget Anda. Personal untuk setiap pengguna.",
    accent: "var(--ui-purple)",
    glow: "rgba(167,139,250,0.4)",
  },
];

export function OnboardingScreen() {
  const router = useRouter();
  const navigate = useAppStore(selectNavigate);
  const [step, setStep] = useState(0);

  useSyncScreen("onboarding");

  const currentStep = ONBOARDING_STEPS[step];

  const goToPersona = () => {
    navigate("persona");
    router.push("/persona");
  };

  const handleContinue = () => {
    if (step < ONBOARDING_STEPS.length - 1) {
      setStep((value) => value + 1);
      return;
    }

    goToPersona();
  };

  return (
    <AppShell contentClassName="px-6 pb-8" className="md:py-6">
      <div className="flex h-full flex-col py-8">
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div
            className="mb-8 flex h-36 w-36 items-center justify-center rounded-full border-2 text-6xl"
            style={{
              background: `radial-gradient(circle, color-mix(in srgb, ${currentStep.accent} 22%, transparent), transparent 72%)`,
              borderColor: `color-mix(in srgb, ${currentStep.accent} 45%, transparent)`,
              boxShadow: `0 0 64px ${currentStep.glow}`,
            }}
          >
            {currentStep.icon}
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-ui-text">{currentStep.title}</h1>
          <p className="mt-3 max-w-[290px] text-sm leading-relaxed text-ui-text-muted">
            {currentStep.description}
          </p>
        </div>

        <div className="mb-7 flex justify-center gap-2">
          {ONBOARDING_STEPS.map((_, index) => {
            const isActive = index === step;
            return (
              <span
                key={index}
                className="h-2 rounded-full transition-[width,background-color] duration-300"
                style={{
                  width: isActive ? 24 : 8,
                  backgroundColor: isActive ? currentStep.accent : "var(--ui-border)",
                }}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleContinue}
          className="h-12 w-full rounded-[var(--radius-md)] text-sm font-semibold text-white transition"
          style={{
            backgroundColor: currentStep.accent,
            boxShadow: `0 10px 30px ${currentStep.glow}`,
          }}
        >
          {step < ONBOARDING_STEPS.length - 1 ? "Lanjut" : "Mulai Sekarang"}
        </button>

        {step < ONBOARDING_STEPS.length - 1 ? (
          <button
            type="button"
            onClick={goToPersona}
            className="mt-2 h-10 text-sm font-medium text-ui-text-dim transition hover:text-ui-text-muted"
          >
            Lewati
          </button>
        ) : null}
      </div>
    </AppShell>
  );
}
