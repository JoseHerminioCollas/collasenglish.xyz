import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "../globals.css";
import FooterCta from "./FooterCta";
import LanguageSwitch from "./LanguageSwitch";
import NavLinks from "./NavLinks";
import SectionSubNav, { type SubNavItem } from "./SectionSubNav";
import { WHATSAPP_DISPLAY, WhatsAppLink } from "./TrackedLink";
import { getDictionary } from "../_content";
import { sectionPathPairs } from "../_lib/sectionPages";
import {
  SECTIONS,
  SECTION_MAPS,
  SITE_URL,
  localePath,
  pageAlternates,
  sectionPath,
  type Locale,
  type Section,
} from "../_lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Collas English",
  alternateName: "CollasEnglish",
  url: SITE_URL,
  founder: { "@type": "Person", name: "Jose Collas" },
};

/** Site-wide metadata for one language; pages override title/description. */
export function siteMetadata(locale: Locale): Metadata {
  const { site } = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: site.title,
    description: site.description,
    applicationName: "Collas English",
    keywords: site.keywords,
    alternates: pageAlternates(locale, "/"),
    openGraph: {
      title: site.ogTitle,
      description: site.ogDescription,
      url: localePath(locale, "/"),
      siteName: "Collas English",
      locale: site.ogLocale,
      alternateLocale: locale === "es" ? "en_US" : "es_PE",
      images: ["/opengraph-image.jpg"],
    },
  };
}

/** Sub menus for sections with more than one view: the guide and its map (#23). */
function subNavSections(locale: Locale): { label: string; items: SubNavItem[] }[] {
  return (Object.keys(SECTIONS) as Section[]).flatMap((section) => {
    const views = getDictionary(locale)[section].map?.views;
    const mapPath = SECTION_MAPS[section]?.[locale];
    if (!views || !mapPath) return [];
    return [
      {
        label: views.label,
        items: [
          { href: sectionPath(section, locale), ...views.guide },
          { href: mapPath, ...views.map },
        ],
      },
    ];
  });
}

export default function SiteLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = getDictionary(locale);

  return (
    <html
      lang={locale}
      // Smooth scrolling (globals.css) is for in-page links only; this tells
      // Next.js to jump straight to the top when opening another page.
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-YPVCSFR1YZ"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YPVCSFR1YZ');
          `}
        </Script>
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans">
        <header className="w-full bg-foreground text-background shadow">
          <div className="px-6 py-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <div className="text-2xl font-bold">
              Collas English
              <br />
              <small className="text-lg">{t.site.tagline}</small>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <NavLinks locale={locale} nav={t.nav} />
              <LanguageSwitch locale={locale} pairs={sectionPathPairs()} />
            </div>
          </div>
          <SectionSubNav sections={subNavSections(locale)} />
        </header>

        {/* Main content */}
        <main className="flex-1 flex items-center justify-center p-8">
          {children}
        </main>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />

        {/* Footer */}
        <footer className="w-full px-6 py-6 bg-foreground text-background text-sm text-center">
          <FooterCta
            contactPath={localePath(locale, "/contact/")}
            text={t.cta.text}
            button={t.cta.button}
          />
          <p className="mb-1">
            {t.whatsapp.label}:{" "}
            <WhatsAppLink
              message={t.whatsapp.message}
              location="footer"
              className="underline hover:opacity-80"
            >
              {WHATSAPP_DISPLAY}
            </WhatsAppLink>
          </p>
          © {new Date().getFullYear()} {t.site.footer}
        </footer>
      </body>
    </html>
  );
}
