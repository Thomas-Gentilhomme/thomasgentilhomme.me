"use client";

import { useEffect, useRef } from "react";
import { content } from "@/content/site";
import { H, W, skylineY } from "@/components/lineArt";
import { useLanguage } from "@/components/LanguageProvider";
import { useStage } from "@/components/StageProvider";

const SINK = 3; // les pieds « mordent » un peu dans la ligne de crête (px)
const SMOOTH_Y_MS = 30; // amortissement de la hauteur (ms) : court, pour ne pas « flotter » après un pic
const SMOOTH_ANGLE_MS = 160; // amortissement de l'inclinaison (ms), plus doux

/**
 * Vitesse de course en pixels par seconde, selon la largeur de l'écran :
 * ~12 % de la largeur par seconde (≈ 8 s pour traverser), entre 95 et 170.
 * Sur téléphone (390 px) : 95 px/s (≈ 4 s) ; sur grand écran : 170 px/s.
 */
const speedFor = (screenWidth: number) => Math.min(170, Math.max(95, screenWidth * 0.12));

/**
 * Le mini-moi en trail runner. Il apparaît quand on clique sur le portrait et
 * court de gauche à droite le long de la ligne d'horizon des montagnes, en
 * boucle, en s'inclinant selon la pente. Un clic dessus (ou Échap) ramène le
 * portrait.
 *
 * - Les jambes et les bras sont animés en CSS (classes .rn-* dans globals.css).
 * - La position est recalculée à chaque image (requestAnimationFrame) et écrite
 *   directement dans le style : pas de re-rendu React, donc fluide.
 * Étape 3 : pour le mini-jeu, ce sont les montagnes qui défileront ; il suffira
 * de décaler x dans skylineY(x + défilement) et de garder le coureur fixe.
 */
export default function TrailRunner() {
  const { phase, stop } = useStage();
  const { lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const running = phase === "running";

  // Échap ramène le portrait.
  useEffect(() => {
    if (!running) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && stop();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [running, stop]);

  // Boucle d'animation : avance, colle à la crête, s'incline.
  useEffect(() => {
    const el = ref.current;
    const box = document.getElementById("mountains");
    if (!running || !el || !box) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = -el.offsetWidth; // départ juste hors de l'écran, à gauche
    let last = performance.now();
    let frame = 0;

    // Valeurs affichées, rattrapant en douceur les valeurs « cibles » : au
    // passage d'un sommet, la crête casse net ; sans amortissement le coureur
    // basculerait d'un coup d'une pente à l'autre.
    let shownY: number | null = null;
    let shownAngle = 0;

    /** Hauteur du sol (px, à l'écran) sous l'abscisse px, et sa pente. */
    const ground = (r: DOMRect, px: number, half: number) => {
      const sx = r.width / W; // pixels par unité du viewBox, en largeur
      const sy = r.height / H; // … et en hauteur (le dessin est étiré)
      // Hauteur moyenne de la crête autour du coureur, pondérée en triangle
      // (le point sous lui compte le plus) : les sommets sont arrondis et il
      // redescend tout de suite après un pic, sans rester en l'air.
      const top = (cx: number) => {
        let sum = 0;
        let weights = 0;
        for (let k = -half; k <= half; k += 1) {
          const wt = 1 - Math.abs(k) / (half + 1);
          sum += skylineY((cx + k - r.left) / sx) * wt;
          weights += wt;
        }
        return r.top + (sum / weights) * sy;
      };
      const y = top(px);
      const d = half * 1.5; // pente mesurée sur une base large : ignore le petit relief
      const slope = Math.atan2(top(px + d) - top(px - d), 2 * d);
      return { y, angle: (slope * 180) / Math.PI };
    };

    const place = (dt: number) => {
      const r = box.getBoundingClientRect();
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const target = ground(r, x, w * 0.7);
      // Lissage exponentiel : on parcourt une part de l'écart à chaque image,
      // d'autant plus grande que l'image a duré longtemps (indépendant des FPS).
      const first = dt <= 0 || shownY === null;
      const ay = first ? 1 : 1 - Math.exp(-dt / SMOOTH_Y_MS);
      const aa = first ? 1 : 1 - Math.exp(-dt / SMOOTH_ANGLE_MS);
      shownY = shownY === null ? target.y : shownY + (target.y - shownY) * ay;
      shownAngle += (target.angle * 0.8 - shownAngle) * aa; // un peu moins penché que la pente
      el.style.transform = `translate3d(${x - w / 2}px, ${shownY - h + SINK}px, 0) rotate(${shownAngle}deg)`;
    };

    const tick = (now: number) => {
      const dt = Math.min(50, now - last); // évite un grand saut après un onglet en pause
      last = now;
      x += (speedFor(window.innerWidth) * dt) / 1000;
      if (x > window.innerWidth + el.offsetWidth) {
        x = -el.offsetWidth; // retour à gauche : on repart sans amortissement
        shownY = null;
      }
      place(dt);
      frame = requestAnimationFrame(tick);
    };

    if (reduced) {
      // Mouvement réduit : il reste posé sur un sommet, sans courir.
      x = window.innerWidth * 0.62;
      place(0);
      const onResize = () => place(0);
      window.addEventListener("resize", onResize);
      return () => window.removeEventListener("resize", onResize);
    }

    place(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  if (!running) return null;

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label={content[lang].stage.back}
      title={content[lang].stage.back}
      onClick={stop}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          stop();
        }
      }}
      // Placé hors écran avant la première image calculée ; l'origine de la
      // rotation est sous les pieds.
      style={{ transform: "translate3d(-200px, -200px, 0)", transformOrigin: "50% 100%" }}
      className="fixed left-0 top-0 z-10 cursor-pointer text-foreground"
    >
      <RunnerSprite />
    </div>
  );
}

const limb = { stroke: "currentColor", strokeLinecap: "round" as const };

/**
 * Bras : pivote à l'épaule ; l'avant-bras reste plié vers l'avant au coude.
 * La main (≈ 29.4, 26.6) tient un bâton de rando. Le bâton pivote autour de la
 * main en sens inverse du bras (.rn-pole) : il reste presque vertical et sa
 * pointe va vers l'avant quand le bras avance, comme quand on plante le bâton.
 */
function Arm({ far }: { far?: boolean }) {
  return (
    <g className={`rn-arm ${far ? "rn-far" : ""}`} style={{ transformOrigin: "23px 18px" }}>
      <g className="rn-pole" style={{ transformOrigin: "29.4px 26.6px" }}>
        {/* Bâton, poignée un peu au-dessus de la main, pointe au sol */}
        <line x1="29.4" y1="24.6" x2="29.4" y2="57.5" strokeWidth="1.1" {...limb} />
        {/* Rondelle près de la pointe */}
        <line x1="28.2" y1="54.6" x2="30.6" y2="54.6" strokeWidth="0.9" {...limb} />
      </g>
      <line x1="23" y1="18" x2="23" y2="25.5" strokeWidth="3.2" {...limb} />
      <g style={{ transformOrigin: "23px 25.5px", transform: "rotate(-80deg)" }}>
        <line x1="23" y1="25.5" x2="23" y2="32" strokeWidth="3" {...limb} />
      </g>
    </g>
  );
}

/** Jambe : la cuisse pivote à la hanche, le tibia au genou. */
function Leg({ far }: { far?: boolean }) {
  return (
    <g className={`rn-thigh ${far ? "rn-far" : ""}`} style={{ transformOrigin: "19px 33px" }}>
      <line x1="19" y1="33" x2="19" y2="45.5" strokeWidth="4.4" {...limb} />
      <g className="rn-shin" style={{ transformOrigin: "19px 45.5px" }}>
        <line x1="19" y1="45.5" x2="19" y2="56.5" strokeWidth="3.6" {...limb} />
        {/* Chaussure de trail */}
        <line x1="18.5" y1="57" x2="23.5" y2="57.5" strokeWidth="3" {...limb} />
      </g>
    </g>
  );
}

/**
 * Le dessin du coureur (silhouette pleine, couleur du texte), tourné vers la
 * droite comme le portrait. Repère : viewBox 40 × 60, pieds vers y = 58.
 * Chaque membre est un groupe qui pivote autour de son articulation
 * (transformOrigin) : épaule, coude, hanche, genou.
 */
function RunnerSprite() {
  return (
    <svg viewBox="0 0 40 60" className="h-12 w-auto overflow-visible md:h-14" aria-hidden>
      <g className="rn-bob">
        {/* Membres du côté éloigné, plus pâles pour donner de la profondeur */}
        <Arm far />
        <Leg far />
        {/* Gros sac de trek, un peu plus pâle pour se détacher du corps */}
        <g fill="currentColor" opacity="0.75">
          {/* Corps du sac, du haut des épaules jusqu'aux hanches */}
          <rect x="7.5" y="12" width="13" height="21" rx="3.5" />
          {/* Rabat du dessus, qui dépasse au-dessus des épaules */}
          <rect x="8" y="8.6" width="11" height="5" rx="2.5" />
          {/* Tapis de sol roulé sous le sac */}
          <rect x="6.5" y="31.5" width="12" height="4.2" rx="2.1" />
        </g>
        {/* Sangles (couleur du fond = petites découpes dans le sac) */}
        <g stroke="var(--background)" strokeWidth="0.8" strokeLinecap="round">
          <line x1="9.5" y1="14.2" x2="18.5" y2="14.2" />
          <line x1="10" y1="24" x2="10" y2="30" />
        </g>
        {/* Buste penché en avant */}
        <line x1="23" y1="17" x2="19" y2="33" strokeWidth="7.5" {...limb} />
        <Leg />
        {/* Tête, quelques boucles qui dépassent derrière la casquette */}
        <circle cx="25.5" cy="9.5" r="5.2" fill="currentColor" />
        <circle cx="21" cy="10.2" r="1.9" fill="currentColor" />
        <circle cx="21.6" cy="12.6" r="1.6" fill="currentColor" />
        {/* Casquette : calotte, bandeau (découpe couleur du fond) et visière vers l'avant */}
        <path d="M 19.8,8.8 A 5.9,5.6 0 0 1 31.4,8.4 Z" fill="currentColor" />
        <line x1="20.3" y1="8.9" x2="30.9" y2="8.5" stroke="var(--background)" strokeWidth="0.7" />
        <line x1="29.8" y1="8.3" x2="35" y2="9.2" strokeWidth="1.8" {...limb} />
        <Arm />
      </g>
    </svg>
  );
}
