import FaceSvg from "@/components/FaceSvgBis";
import LanguageSwitch from "@/components/LanguageSwitch";
import ThemeToggle from "@/components/ThemeToggle";
import IntroColumn from "@/components/IntroColumn";

// Le dossier (site) est un "groupe de routes" : les parenthèses n'apparaissent
// pas dans l'URL. Ce layout entoure l'accueil ET les pages détaillées, donc le
// portrait et la colonne du nom restent en place quand on navigue.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative grid min-h-dvh w-full grid-cols-1 gap-8 pb-[25vh] pt-8 md:grid-cols-[auto_auto_minmax(0,40rem)] md:justify-start md:items-center md:gap-12 md:py-0"> {/* mobile : pb-[25vh] laisse la fin du texte au-dessus des montagnes */}
      {/* Coin supérieur droit (hors grille grâce à `absolute`) */}
      <div className="absolute right-6 top-6 z-10 flex items-center gap-2">
        <ThemeToggle />
        <LanguageSwitch />
      </div>

      {/* Colonne 1 : portrait (reste visible quand la page défile) */}
      <FaceSvg className="mr-auto h-[40vh] w-auto md:sticky md:top-[7.5vh] md:h-[85vh] md:self-start" />

      {/* Colonne 2 : nom + liens */}
      <IntroColumn />

      {/* Colonne 3 : le contenu propre à chaque page */}
      <div className="min-w-0 md:max-h-[79dvh] md:self-start md:overflow-y-auto md:[scrollbar-width:none] md:[&::-webkit-scrollbar]:hidden md:pb-10 md:[mask-image:linear-gradient(to_bottom,black_calc(100%_-_2.5rem),transparent)] md:[-webkit-mask-image:linear-gradient(to_bottom,black_calc(100%_-_3rem),transparent)]">
        {children}
      </div>
    </main>
  );
}
