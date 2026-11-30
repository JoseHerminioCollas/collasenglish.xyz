import { ContactCta } from "./TrackedLink";
import { getDictionary } from "../_content";
import { localePath, type Locale } from "../_lib/i18n";

const paragraph = "text-lg max-w-2xl text-center mb-8";
const externalLink = "underline hover:opacity-80";

export default function AboutView({ locale }: { locale: Locale }) {
  const a = getDictionary(locale).about;

  return (
    <section className="flex flex-col items-center justify-center bg-background text-foreground font-sans px-6">
      <h1 className="text-4xl font-bold mb-6">{a.h1}</h1>
      <p className={paragraph}>{a.lead}</p>
      <p className={paragraph}>{a.bio}</p>

      <p className={paragraph}>
        {a.esperanzaBefore}{" "}
        <a
          href="https://esperanzainc.org/"
          target="_blank"
          rel="noopener noreferrer"
          className={externalLink}
        >
          Esperanza
        </a>{" "}
        {a.esperanzaAfter}
      </p>

      <p className={paragraph}>{a.today}</p>

      <p className={paragraph}>
        {a.teflBefore}{" "}
        <a
          href="https://maximonivel.com/tefl-tesol/peru/"
          target="_blank"
          rel="noopener noreferrer"
          className={externalLink}
        >
          Máximo Nivel
        </a>
        {a.teflAfter}
      </p>

      <ContactCta
        href={localePath(locale, "/contact/")}
        location="about_page"
        className="px-6 py-3 bg-foreground text-background rounded-lg shadow hover:opacity-90 transition"
      >
        {a.cta}
      </ContactCta>
    </section>
  );
}
