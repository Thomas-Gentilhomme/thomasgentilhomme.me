import { useId } from "react";
import { H, W, crestArea, crestLine, layers, ridgeFacets } from "@/components/lineArt";

// Inclinaison de l'arête qui sépare le flanc hachuré du flanc vide
// (unités du viewBox 1440 × 400).
const SLANT = 40;

// Opacité du trait de crête, du plan lointain au plan proche.
const strokeOpacity = [0.35, 0.55, 0.85];

/**
 * Montagnes "au trait" à flancs hachurés : sur chaque sommet, un flanc est hachuré
 * et l'autre reste vide, séparés par une arête irrégulière.
 * Même couleur `mountain` que le reste du site (clair/sombre automatique).
 */
export default function LineArtMountains() {
  const uid = useId().replace(/:/g, "");

  return (
    // Téléphone : posées en bas de la page (absolute), on les découvre en
    // défilant jusqu'en bas, donc le texte ne passe jamais dessus.
    // Écran large (md:) : fixées en bas de l'écran, comme avant.
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[24vh] overflow-hidden text-mountain md:fixed md:h-[34vh]"
    >
      {/* Le dessin est étiré pour remplir la boîte. Sur un écran étroit il serait
          comprimé en largeur (sommets trop pointus) : on lui garde donc au moins
          1000 px de large, centré, et les côtés débordent (cachés). */}
      <svg
        id="mountains" // repère pour le coureur (TrailRunner), qui lit sa position à l'écran
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="absolute bottom-0 left-1/2 h-full w-full min-w-[1000px] -translate-x-1/2"
      >
        <defs>
          {/* Deux directions de hachures : un flanc penché à gauche, l'autre à droite. */}
          <pattern id={`${uid}-ha`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(58)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          </pattern>
          <pattern id={`${uid}-hb`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-68)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          </pattern>
        </defs>

        {layers.map((layer, li) => (
          <g key={li}>
            {/* Plan plein, couleur du fond : cache les traits des plans arrière. */}
            <path d={crestArea(layer, 0, W)} style={{ fill: "var(--background)" }} />

            {layer.regions.map((r, pi) => {
              // Un flanc hachuré, l'autre vide ; le côté alterne d'un sommet à l'autre.
              const side = (pi + li) % 2 === 0 ? "right" : "left";
              const f = ridgeFacets(layer, r, side, SLANT, 7 * (li + 1) + pi * 13);
              return (
                <g key={pi}>
                  <path d={f.filled} fill={`url(#${uid}-${side === "right" ? "hb" : "ha"})`} />
                  {/* Arête irrégulière entre le flanc plein et le flanc vide. */}
                  <path
                    d={f.edge}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeOpacity={Math.min(1, strokeOpacity[li] + 0.1)}
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              );
            })}

            {/* Trait de crête. */}
            <path
              d={crestLine(layer, 0, W)}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeOpacity={strokeOpacity[li]}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
