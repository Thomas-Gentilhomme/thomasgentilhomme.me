"use client";

import type { ReactNode } from "react";
import { content } from "@/content/site";
import { useLanguage } from "@/components/LanguageProvider";
import { useStage } from "@/components/StageProvider";

/**
 * Rend le portrait cliquable : un clic (ou Entrée / Espace au clavier) le fait
 * disparaître et lance le coureur sur les crêtes.
 *
 * Seule la silhouette réagit à la souris, pas le rectangle autour : le
 * conteneur ignore la souris (pointer-events-none) et seuls les tracés du
 * dessin la captent ([&_path]:pointer-events-auto). Le clic remonte ensuite
 * jusqu'au conteneur, qui le traite.
 */
export default function FaceButton({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const { lang } = useLanguage();
  const { phase, start } = useStage();
  const hidden = phase !== "idle";

  return (
    <div
      role="button"
      tabIndex={hidden ? -1 : 0}
      aria-label={content[lang].stage.run}
      aria-hidden={hidden}
      title={hidden ? undefined : content[lang].stage.run}
      onClick={() => !hidden && start()}
      onKeyDown={(e) => {
        if (!hidden && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          start();
        }
      }}
      className={`pointer-events-none rounded-lg transition-[opacity,transform,height,margin] duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground/40 ${
        hidden
          ? "scale-95 opacity-0 max-md:h-0" // écran étroit : replié pour que le nom reprenne la place
          : "hover:opacity-90 [&_path]:pointer-events-auto [&_path]:cursor-pointer"
      } ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
