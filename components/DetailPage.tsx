"use client";

import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { content, profile, type Entry } from "@/content/site";
import { useLanguage } from "@/components/LanguageProvider";
import { RichText } from "@/components/RichText";
import TypedText from "@/components/TypedText";

export type DetailSection = "about" | "education" | "experience" | "projects";

const linkClass =
  "underline underline-offset-4 transition-opacity hover:opacity-60";

function EntryItem({ entry }: { entry: Entry }) {
  return (
    <li className="flex flex-col gap-1">
      <h3 className="text-sm font-medium">
        {entry.href ? (
          <a
            href={entry.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {entry.title}
          </a>
        ) : (
          entry.title
        )}
      </h3>
      {entry.subtitle && (
        <p className="text-xs text-foreground/70">{entry.subtitle}</p>
      )}
      {entry.period && (
        <p className="text-xs text-foreground/50">{entry.period}</p>
      )}
      {entry.details && (
        <ul className="mt-2 flex list-disc flex-col gap-1 pl-4 text-xs leading-6 marker:text-foreground/40">
          {entry.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

/** Gabarit commun aux pages /about, /education, /experience et /projects. */
export default function DetailPage({ section }: { section: DetailSection }) {
  const { lang } = useLanguage();
  const t = content[lang];

  return (
    // Portrait, nom et liens viennent de app/(site)/layout.tsx : ici, seulement
    // la 3ᵉ colonne. md:py-16 donne de l'air en haut et en bas quand on défile.
    <section className="flex max-w-2xl flex-col gap-8 px-6 md:self-start md:px-0 md:py-16">
      <h2 className="font-heading text-3xl font-semibold tracking-tight">
        <TypedText key={`${section}-${lang}`} lines={[t.nav[section]]} startMs={250} />
      </h2>

      {section === "about" ? (
        <div className="flex flex-col gap-4 text-xs leading-6">
          {t.description.long.split("\n\n").map((paragraph) => (
            <p key={paragraph}>
              <RichText text={paragraph} linkClassName={linkClass} />
            </p>
          ))}
          <div className="mt-4 flex flex-col items-start gap-2">
            <a href={`mailto:${profile.email}`} className={linkClass}>
              {profile.email}
            </a>
            <ul className="mt-2 flex gap-3">
              <li>
                <a
                  href={profile.linkedin}
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-opacity hover:opacity-60"
                >
                  <FaLinkedin className="size-5" aria-hidden />
                </a>
              </li>
              <li>
                <a
                  href={profile.github}
                  aria-label="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-opacity hover:opacity-60"
                >
                  <FaGithub className="size-5" aria-hidden />
                </a>
              </li>
            </ul>
            <p className="mt-2 text-foreground/70">{profile.location}</p>
          </div>
        </div>
      ) : (
        <ul className="flex flex-col gap-8">
          {t[section].map((entry) => (
            <EntryItem key={`${entry.title}-${entry.subtitle}`} entry={entry} />
          ))}
        </ul>
      )}
    </section>
  );
}
