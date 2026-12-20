// Montagnes "dessin au trait" (flancs hachurés). Calcul pur : les
// tracés sont fabriqués une fois à partir de quelques sommets, avec un
// générateur pseudo-aléatoire à graine (mêmes formes à chaque chargement).

export const W = 1440; // largeur du viewBox
export const H = 400; // hauteur du viewBox

function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Un sommet : position x, hauteur, largeurs de base à gauche (wl) et à droite (wr). */
export type Peak = { x: number; h: number; wl: number; wr: number };

export type Layer = {
  pts: [number, number][]; // la crête, de gauche à droite
  regions: { xs: number; x0: number; x1: number }[]; // un sommet + sa zone
};

/** Crête d'un ensemble de sommets (on garde le plus haut), avec un peu de rugosité. */
export function buildLayer(peaks: Peak[], seed: number): Layer {
  const rand = rng(seed);
  const sorted = [...peaks].sort((a, b) => a.x - b.x);
  const pts: [number, number][] = [];
  for (let x = 0; x <= W; x += 6) {
    let rise = 0;
    for (const p of sorted) {
      const t = Math.abs(x - p.x) / (x < p.x ? p.wl : p.wr);
      if (t < 1) rise = Math.max(rise, p.h * Math.pow(1 - t, 1.08));
    }
    const jag = rise > 0 ? (rand() - 0.5) * 3 + Math.sin(x / 17 + seed) * 1.2 : 0;
    pts.push([x, Math.min(H, H - rise - jag)]);
  }
  const regions = sorted.map((p, i) => ({
    xs: p.x,
    x0: i === 0 ? 0 : (sorted[i - 1].x + p.x) / 2,
    x1: i === sorted.length - 1 ? W : (p.x + sorted[i + 1].x) / 2,
  }));
  return { pts, regions };
}

const fmt = (n: number) => n.toFixed(1);

/** Ligne le long de la crête entre x = from et x = to. */
export function crestLine(l: Layer, from: number, to: number) {
  const sel = l.pts.filter(([x]) => x >= from && x <= to);
  return "M" + sel.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join(" L");
}

/** Surface sous la crête entre from et to, fermée vers le bas. */
export function crestArea(l: Layer, from: number, to: number) {
  const sel = l.pts.filter(([x]) => x >= from && x <= to);
  const first = sel[0];
  const last = sel[sel.length - 1];
  return `M${fmt(first[0])} ${H} L${sel.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join(" L")} L${fmt(last[0])} ${H} Z`;
}

// Grandes arêtes : trois plans, du plus lointain au plus proche.
export const layers: Layer[] = [
  buildLayer(
    [
      { x: 1040, h: 300, wl: 420, wr: 250 },
      { x: 860, h: 205, wl: 130, wr: 150 },
      { x: 400, h: 215, wl: 230, wr: 330 },
      { x: 560, h: 150, wl: 110, wr: 120 },
    ],
    11,
  ),
  buildLayer(
    [
      { x: 720, h: 235, wl: 340, wr: 200 },
      { x: 1330, h: 255, wl: 220, wr: 330 },
      { x: 1180, h: 170, wl: 100, wr: 130 },
      { x: 140, h: 175, wl: 200, wr: 260 },
    ],
    23,
  ),
  buildLayer(
    [
      { x: 520, h: 125, wl: 300, wr: 260 },
      { x: 1000, h: 110, wl: 260, wr: 300 },
    ],
    5,
  ),
];


/** Hauteur de la crête en x (interpolation entre deux points voisins). */
export function crestY(l: Layer, x: number) {
  const i = Math.min(l.pts.length - 2, Math.max(0, Math.floor(x / 6)));
  const [xa, ya] = l.pts[i];
  const [xb, yb] = l.pts[i + 1];
  return ya + ((yb - ya) * (x - xa)) / (xb - xa);
}

/**
 * Un flanc hachuré et une arête irrégulière (jamais une ligne droite).
 * Depuis le sommet, l'arête descend en zigzaguant légèrement vers la droite
 * (`slant`). Le flanc `side` est rempli (hachuré) ; l'autre reste vide : on ne
 * voit que le contour. `seed` rend chaque arête différente mais stable.
 */
export function ridgeFacets(
  l: Layer,
  r: { xs: number; x0: number; x1: number },
  side: "left" | "right",
  slant: number,
  seed: number,
) {
  const rand = rng(seed);
  const yTop = crestY(l, r.xs);
  const steps = 12;
  const edge: [number, number][] = [[r.xs, yTop]];
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const x = r.xs + slant * t + (rand() - 0.5) * 26 * Math.sin(Math.PI * t) + Math.sin(i * 1.7 + seed) * 4;
    const y = yTop + (H - yTop) * t + (rand() - 0.5) * 5;
    edge.push([x, Math.min(H, y)]);
  }
  edge[steps] = [r.xs + slant, H];
  const edgePath = "M" + edge.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join(" L");

  let filled: string;
  if (side === "right") {
    const crest = l.pts.filter(([x]) => x >= r.xs && x <= r.x1).reverse();
    filled =
      `${edgePath} L${fmt(r.x1)} ${H} L` +
      crest.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join(" L") +
      " Z";
  } else {
    const crest = l.pts.filter(([x]) => x >= r.x0 && x <= r.xs);
    filled =
      `${edgePath} L${fmt(r.x0)} ${H} L` +
      crest.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join(" L") +
      " Z";
  }
  return { edge: edgePath, filled };
}

/**
 * Ligne d'horizon des montagnes : en chaque x (unités du viewBox), le point le
 * plus haut de tous les plans (y le plus petit). C'est la ligne visible sur
 * laquelle court le mini-moi.
 */
export function skylineY(x: number) {
  const cx = Math.min(W - 0.01, Math.max(0, x));
  return Math.min(...layers.map((l) => crestY(l, cx)));
}
