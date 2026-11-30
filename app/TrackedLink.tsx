"use client";

import Link from "next/link";
import type { ReactNode } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const WHATSAPP_NUMBER = "51912204844";
export const WHATSAPP_DISPLAY = "+51 912 204 844";
const WHATSAPP_TEXT =
  "Hi Jose, I'd like a free 15-minute English starter assessment.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;

function track(event: string, location: string) {
  window.gtag?.("event", event, { link_location: location });
}

/** Internal link to /contact that records a GA4 `contact_cta_click` event. */
export function ContactCta({
  location,
  className,
  children,
}: {
  location: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href="/contact"
      className={className}
      onClick={() => track("contact_cta_click", location)}
    >
      {children}
    </Link>
  );
}

/** WhatsApp chat link that records a GA4 `whatsapp_click` event. */
export function WhatsAppLink({
  location,
  className,
  children,
}: {
  location: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track("whatsapp_click", location)}
    >
      {children}
    </a>
  );
}
