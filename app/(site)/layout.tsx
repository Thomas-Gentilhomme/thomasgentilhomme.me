import FaceSvg from "@/components/FaceSvgBis"; // pour revenir à l'ancienne version : "@/components/FaceSvg"
import LanguageSwitch from "@/components/LanguageSwitch";
import IntroColumn from "@/components/IntroColumn";

// Le dossier (site) est un "groupe de routes" : les parenthèses n'apparaissent
// pas dans l'URL. Ce layout entoure l'accueil ET les pages détaillées, donc le
// portrait et la colonne du nom restent en place quand on navigue.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative grid min-h-dvh w-full grid-cols-1 gap-8 py-8 md:grid-cols-[auto_auto_minmax(0,40rem)] md:justify-start md:items-center md:gap-12 md:py-0">
      {/* Coin supérieur droit (hors grille grâce à `absolute`) */}
      <LanguageSwitch className="absolute right-6 top-6 z-10" />

      {/* Colonne 1 : portrait (reste visible quand la page défile) */}
      <FaceSvg className="mr-auto h-[40vh] w-auto md:sticky md:top-[7.5vh] md:h-[85vh] md:self-start" />

      {/* Colonne 2 : nom + liens */}
      <IntroColumn />

      {/* Colonne 3 : le contenu propre à chaque page */}
      {children}
    </main>
  );
}
