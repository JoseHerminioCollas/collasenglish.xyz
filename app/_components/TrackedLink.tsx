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

function track(event: string, location: string) {
  window.gtag?.("event", event, { link_location: location });
}

/** Link to the contact page that records a GA4 `contact_cta_click` event. */
export function ContactCta({
  href,
  location,
  className,
  children,
}: {
  href: string;
  location: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() => track("contact_cta_click", location)}
    >
      {children}
    </Link>
  );
}

/** WhatsApp chat link (with a pre-filled message) that records a GA4 `whatsapp_click` event. */
export function WhatsAppLink({
  message,
  location,
  className,
  children,
}: {
  message: string;
  location: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track("whatsapp_click", location)}
    >
      {children}
    </a>
  );
}
