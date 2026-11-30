import Link from "next/link";
import { ContactCta, WhatsAppLink } from "./TrackedLink";
import { getDictionary } from "../_content";
import { localePath, type Locale } from "../_lib/i18n";

const primaryButton =
  "px-6 py-3 bg-foreground text-background rounded-lg shadow hover:opacity-90 transition text-center";
const secondaryButton =
  "px-6 py-3 border border-foreground text-foreground rounded-lg hover:bg-foreground hover:text-background transition text-center";

export default function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const h = t.home;
  const contactHref = localePath(locale, "/contact/");
  const aboutHref = localePath(locale, "/about_jose/");

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: t.faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <div className="w-full max-w-4xl flex flex-col items-center gap-16 px-2 sm:px-6 py-8">
      <section className="flex flex-col items-center text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6">{h.h1}</h1>
        <p className="text-lg mb-10 max-w-2xl">{h.intro}</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <ContactCta href={contactHref} location="home_hero" className={primaryButton}>
            {h.ctaBook}
          </ContactCta>
          <WhatsAppLink
            message={t.whatsapp.message}
            location="home_hero"
            className={secondaryButton}
          >
            {h.ctaWhatsapp}
          </WhatsAppLink>
        </div>
      </section>

      <section className="w-full">
        <h2 className="text-3xl font-bold mb-6 text-center">{h.offersTitle}</h2>
        <ul className="grid gap-6 sm:grid-cols-2">
          {h.offers.map(({ title, text }) => (
            <li key={title} className="border border-foreground/20 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold mb-6">{h.scheduleTitle}</h2>
        <dl className="grid grid-cols-[auto_auto] gap-x-8 gap-y-2 text-lg text-left mb-4">
          {h.schedule.map(({ days, hours }) => (
            <div key={days} className="contents">
              <dt className="font-semibold">{days}</dt>
              <dd>{hours}</dd>
            </div>
          ))}
        </dl>
        <p className="max-w-2xl">{h.scheduleNote}</p>
      </section>

      <section className="flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold mb-4">{h.teflTitle}</h2>
        <p className="text-lg max-w-2xl">
          {h.teflText}{" "}
          <Link href={aboutHref} className="underline hover:opacity-80">
            {h.teflLink}
          </Link>
        </p>
      </section>

      <section className="w-full">
        <h2 className="text-3xl font-bold mb-6 text-center">{h.stepsTitle}</h2>
        <ol className="grid gap-6 sm:grid-cols-3">
          {h.steps.map(({ title, text }, i) => (
            <li key={title} className="flex flex-col items-center text-center">
              <span className="w-10 h-10 mb-3 rounded-full bg-foreground text-background font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="w-full max-w-2xl">
        <h2 className="text-3xl font-bold mb-6 text-center">{h.faqTitle}</h2>
        <div className="flex flex-col gap-3">
          {t.faqs.map(({ question, answer }) => (
            <details
              key={question}
              className="border border-foreground/20 rounded-lg px-5 py-4"
            >
              <summary className="font-semibold cursor-pointer">{question}</summary>
              <p className="mt-3">{answer}</p>
            </details>
          ))}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      </section>

      <section className="flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold mb-4">{h.pricesTitle}</h2>
        <p className="text-lg max-w-2xl mb-8">{h.pricesText}</p>
        <div className="flex flex-col sm:flex-row gap-4">
          <ContactCta href={contactHref} location="home_prices" className={primaryButton}>
            {h.ctaContact}
          </ContactCta>
          <Link href={aboutHref} className={secondaryButton}>
            {h.ctaAbout}
          </Link>
        </div>
      </section>
    </div>
  );
}
