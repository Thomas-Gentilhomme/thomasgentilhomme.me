"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

/**
 * État partagé de la « scène » (portrait ↔ coureur), lu par le portrait
 * (FaceButton) et par le coureur (TrailRunner), qui sont à deux endroits
 * différents de la page.
 *
 * - "idle"    : le portrait est affiché.
 * - "running" : le portrait a disparu, le mini-moi court sur les crêtes.
 * Étape 3 (plus tard) : ajouter "game" (montagnes qui défilent, sapins, saut).
 */
export type Phase = "idle" | "running";

type StageValue = {
  phase: Phase;
  start: () => void;
  stop: () => void;
};

const StageContext = createContext<StageValue | null>(null);

// Sur téléphone (sous le point de rupture md = 768 px), tout est empilé :
// on fait défiler la page pour que les montagnes soient bien dégagées.
const isMobile = () => window.matchMedia("(max-width: 767px)").matches;

export function StageProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("idle");

  const start = () => {
    setPhase("running");
    if (isMobile()) {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
    }
  };

  const stop = () => {
    setPhase("idle");
    if (isMobile()) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <StageContext.Provider value={{ phase, start, stop }}>{children}</StageContext.Provider>
  );
}

export function useStage(): StageValue {
  const ctx = useContext(StageContext);
  if (!ctx) throw new Error("useStage doit être utilisé dans <StageProvider>");
  return ctx;
}
