/**
 * Fond aquarelle bleu-vert (public/watercolor.webp), très atténué.
 * L'intensité vient de la variable CSS --wash (plus forte en clair, plus
 * discrète en sombre : voir globals.css). Il s'estompe un peu vers le haut.
 */
export default function WatercolorBackground() {
  const fade = "linear-gradient(to top, black 30%, rgb(0 0 0 / 0.55) 100%)";

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-center"
      style={{
        backgroundImage: "url(/watercolor.webp)",
        opacity: "var(--wash)",
        maskImage: fade,
        WebkitMaskImage: fade,
      }}
    />
  );
}
