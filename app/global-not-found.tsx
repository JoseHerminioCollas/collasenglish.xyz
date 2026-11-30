import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Página no encontrada / Page not found | Collas English",
  robots: { index: false },
};

// Used for any URL that matches no page. Bilingual, since it has no locale.
export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col items-center justify-center gap-8 p-8 bg-background text-foreground font-sans text-center">
        <section>
          <h1 className="text-3xl font-bold mb-3">Página no encontrada</h1>
          <p className="mb-4">La página que buscas no existe.</p>
          <Link href="/" className="underline">
            Ir al inicio
          </Link>
        </section>
        <section lang="en">
          <h2 className="text-2xl font-bold mb-3">Page not found</h2>
          <p className="mb-4">The page you are looking for does not exist.</p>
          <Link href="/en/" className="underline">
            Go to the English home page
          </Link>
        </section>
      </body>
    </html>
  );
}
