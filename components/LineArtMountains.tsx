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
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-[34vh] text-mountain"
    >
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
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
