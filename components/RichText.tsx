import type { ReactNode } from "react";

// Syntaxe de lien minimale, façon Markdown : [texte](url)
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Retire la syntaxe de lien et ne garde que le texte. */
export function stripLinks(text: string): string {
  return text.replace(LINK, "$1");
}

/** Affiche du texte brut en transformant les [texte](url) en vrais liens. */
export function RichText({
  text,
  linkClassName,
}: {
  text: string;
  linkClassName?: string;
}) {
  const parts: ReactNode[] = [];
  let last = 0;

  for (const match of text.matchAll(LINK)) {
    const [full, label, href] = match;
    const start = match.index;
    if (start > last) parts.push(text.slice(last, start));
    parts.push(
      <a
        key={start}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {label}
      </a>,
    );
    last = start + full.length;
  }
  if (last < text.length) parts.push(text.slice(last));

  return <>{parts}</>;
}
