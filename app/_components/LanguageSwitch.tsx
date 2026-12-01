"use client";

import { usePathname } from "next/navigation";
import { localePath, switchLocalePath, type Locale } from "../_lib/i18n";

const languages: {
  locale: Locale;
  name: string;
  /** Hover text when this is the language of the current page. */
  currentTitle: string;
  /** Hover text when this option switches to this language (shown in both languages). */
  switchTitle: string;
}[] = [
  {
    locale: "es",
    name: "Español",
    currentTitle: "Estás viendo esta página en español",
    switchTitle: "Ver esta página en español (View this page in Spanish)",
  },
  {
    locale: "en",
    name: "English",
    currentTitle: "You are viewing this page in English",
    switchTitle: "View this page in English (Ver esta página en inglés)",
  },
];

function GlobeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z" />
    </svg>
  );
}

/**
 * Language switch: Español | English. The current language is highlighted; the other one links to
 * the same page in that language. Plain <a>: each language has its own root
 * layout, so switching is a full page load.
 */
export default function LanguageSwitch({
  locale,
  pairs,
}: {
  locale: Locale;
  /** Paths whose other-language page isn't just the /en prefix (term pages and tutorials). */
  pairs: Record<string, string>;
}) {
  const pathname = usePathname() ?? localePath(locale, "/");
  const label =
    locale === "es" ? "Idioma de la página" : "Page language";

  return (
    <div role="group" aria-label={label} className="flex items-center gap-2">
      <GlobeIcon />
      <div className="flex rounded-full border border-background/60 p-0.5 text-sm font-semibold">
        {languages.map(({ locale: l, name, currentTitle, switchTitle }) =>
          l === locale ? (
            <span
              key={l}
              aria-current="true"
              title={currentTitle}
              className="px-3 py-1 rounded-full bg-background text-foreground"
            >
              {name}
            </span>
          ) : (
            <a
              key={l}
              href={switchLocalePath(pathname, pairs)}
              hrefLang={l}
              lang={l}
              title={switchTitle}
              className="px-3 py-1 rounded-full hover:bg-background/20 transition"
            >
              {name}
            </a>
          ),
        )}
      </div>
    </div>
  );
}
