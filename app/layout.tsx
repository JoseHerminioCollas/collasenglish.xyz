import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavLinks from "./NavLinks";
import Script from "next/script";
import { WHATSAPP_DISPLAY, WhatsAppLink } from "./TrackedLink";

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
  url: "https://collasenglish.xyz",
  founder: { "@type": "Person", name: "Jose Collas" },
};

export const metadata: Metadata = {
  metadataBase: new URL("https://collasenglish.xyz"),
  title: "English Classes in Cusco or Online with Jose Collas",
  description:
    "One-on-one English classes for adults, all levels, with Jose Collas, a native English teacher who specializes in Spanish speakers: business English and exam preparation, in the Cusco region or online. Free 15-minute assessment.",
  applicationName: "Collas English",
  keywords: [
    "learn English online",
    "English classes in Peru",
    "English classes in Cusco",
    "business English",
    "English exam preparation",
    "one-on-one English classes",
    "English for Spanish speakers",
    "in-person English classes",
    "English teacher",
    "Jose Collas",
    "virtual classes",
    "TEFL",
    "ESL",
    "Peru",
    "grammar",
  ],
  openGraph: {
    title: "Collas English - Learn English with Jose Collas",
    description:
      "One-on-one English classes for adults, all levels, specializing in Spanish speakers, in Cusco or online: business English and exam preparation. Free 15-minute assessment.",
    url: "https://collasenglish.xyz",
    siteName: "Collas English",
    images: ["/opengraph-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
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
        <header className="w-full px-6 py-4 bg-foreground text-background shadow flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="text-2xl font-bold">
            Collas English
            <br />
            <small className="text-lg">Learn English with Jose Collas</small>
          </div>
          <NavLinks />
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
        <footer className="w-full px-6 py-4 bg-foreground text-background text-sm text-center">
          <p className="mb-1">
            WhatsApp:{" "}
            <WhatsAppLink location="footer" className="underline hover:opacity-80">
              {WHATSAPP_DISPLAY}
            </WhatsAppLink>
          </p>
          © {new Date().getFullYear()} Collas English, Jose Collas, English
          Teacher. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
