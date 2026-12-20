// Texte « tapé au clavier » : les lettres apparaissent une à une, un curseur
// vertical les accompagne puis reste à la fin en clignotant.
// Utilisé pour le nom (accueil) et pour le titre de chaque page.

const LINE_PAUSE_MS = 300; // pause supplémentaire au retour à la ligne

// Rythme un peu irrégulier, comme une vraie frappe (75 à 150 ms par lettre).
const interval = (i: number) => 75 + ((i * 53) % 7) * 12;

type Char = { ch: string; delay: number; duration: number; last: boolean };

/** Calcule, pour chaque lettre, son délai d'apparition et la durée de son curseur. */
function timeline(lines: string[], startMs: number): Char[][] {
  let clock = startMs;
  let index = 0;
  const result = lines.map((line, li) => {
    if (li > 0) clock += LINE_PAUSE_MS;
    return [...line].map((ch) => {
      const delay = clock;
      clock += interval(index++);
      return { ch, delay, duration: 0, last: false };
    });
  });
  // La durée d'un curseur "de passage" = le temps jusqu'à la lettre suivante.
  const flat = result.flat();
  flat.forEach((c, i) => {
    c.last = i === flat.length - 1;
    c.duration = c.last ? 0 : flat[i + 1].delay - c.delay;
  });
  return result;
}

const ms = (n: number) => `${n}ms`;

type Props = {
  /** Le texte, une chaîne par ligne. */
  lines: string[];
  /** false : texte fixe, sans animation ni curseur. */
  animate?: boolean;
  /** Pause avant la première lettre, en ms. */
  startMs?: number;
};

export default function TypedText({ lines, animate = true, startMs = 600 }: Props) {
  if (!animate) {
    return (
      <>
        {lines.map((line, li) => (
          <span key={li}>
            {li > 0 && <br />}
            {line}
          </span>
        ))}
      </>
    );
  }

  const timed = timeline(lines, startMs);

  return (
    <>
      {/* Lecteurs d'écran et moteurs de recherche : le texte complet, sans animation. */}
      <span className="sr-only">{lines.join(" ")}</span>

      <span aria-hidden>
        {timed.map((line, li) => (
          <span key={li}>
            {li > 0 && <br />}
            {line.map((c, ci) => (
              <span
                key={ci}
                className="type-char relative"
                style={{ animationDelay: ms(c.delay) }}
              >
                {/* Curseur d'attente, avant la toute première lettre. */}
                {li === 0 && ci === 0 && (
                  <span
                    className="type-caret type-caret-pre"
                    style={{ animationDuration: ms(c.delay) }}
                  />
                )}
                {c.ch}
                {/* Curseur : visible juste après cette lettre jusqu'à la suivante ;
                    pour la dernière, il reste et clignote. */}
                <span
                  className={`type-caret ${c.last ? "type-caret-end" : "type-caret-pass"}`}
                  style={{
                    animationDelay: ms(c.delay),
                    ...(c.last ? {} : { animationDuration: ms(c.duration) }),
                  }}
                />
              </span>
            ))}
          </span>
        ))}
      </span>
    </>
  );
}
