import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import Credits from "@/components/Credits";
import LineArtMountains from "@/components/LineArtMountains";
import WatercolorBackground from "@/components/WatercolorBackground";
import { LanguageProvider } from "@/components/LanguageProvider";
import { StageProvider } from "@/components/StageProvider";
import TrailRunner from "@/components/TrailRunner";
import "./globals.css";

// Titres (le nom)
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
});

// Texte courant (associée à font-sans dans globals.css)
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Thomas Gentilhomme",
  description: "Site personnel de Thomas Gentilhomme : présentation, parcours et projets.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning : le script ci-dessous ajoute data-theme à <html>
    // avant que React ne démarre ; sans cet attribut, React signalerait un écart.
    <html
      suppressHydrationWarning
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="relative min-h-full flex flex-col">
        <WatercolorBackground />
        <LineArtMountains />
        <LanguageProvider>
          {/* État partagé portrait ↔ coureur (voir StageProvider.tsx). */}
          <StageProvider>
            {children}
            <TrailRunner />
          </StageProvider>
        </LanguageProvider>
        <Credits />
      </body>
    </html>
  );
}
