"use client";

import { usePathname } from "next/navigation";
import { ContactCta } from "./TrackedLink";

/**
 * "Book a free assessment" box in the site footer. Hidden on the contact
 * page, where the button would only link to the page you're on.
 */
export default function FooterCta({
  contactPath,
  text,
  button,
}: {
  contactPath: string;
  text: string;
  button: string;
}) {
  const pathname = usePathname();
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (path === contactPath) return null;

  return (
    <div className="max-w-2xl mx-auto mb-6 pb-6 border-b border-background/20">
      <p className="mb-4 text-base">{text}</p>
      <ContactCta
        href={contactPath}
        location="footer"
        className="inline-block px-6 py-3 bg-background text-foreground font-semibold rounded-lg shadow hover:opacity-90 transition"
      >
        {button}
      </ContactCta>
    </div>
  );
}
