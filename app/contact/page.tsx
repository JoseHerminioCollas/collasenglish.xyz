import type { Metadata } from "next";
import { WHATSAPP_DISPLAY, WhatsAppLink } from "../TrackedLink";

export const metadata: Metadata = {
  title: "Contact Jose Collas: English Classes in Cusco or Online",
  description:
    "Book a free 15-minute English assessment with Jose Collas. One-on-one classes for adults in the Cusco region or online. Message on WhatsApp or use the contact form.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <section className="w-full flex flex-col items-center justify-center bg-background text-foreground font-sans px-6">
      <h1 className="text-3xl font-bold mb-4 text-center">Contact Jose Collas at Collas English</h1>
      <p className="text-lg max-w-2xl text-center mb-6">
        Book your free 15-minute starter assessment, or ask about classes. The
        fastest way to reach Jose is WhatsApp.
      </p>
      <WhatsAppLink
        location="contact_page"
        className="px-6 py-3 mb-8 bg-foreground text-background rounded-lg shadow hover:opacity-90 transition text-center"
      >
        WhatsApp: {WHATSAPP_DISPLAY}
      </WhatsAppLink>
      <p className="mb-4">Or send a message with this form:</p>

      <iframe
        src="https://docs.google.com/forms/d/e/1FAIpQLScSufj0qyhn8LvTcSf7Mvm-oq0h2XQdWl_9x5to3uJ-5KR2mw/viewform?embedded=true"
        title="Contact form for Collas English"
        className="w-full max-w-[640px] h-[1000px]"
      >
        Loading…
      </iframe>
    </section>
  );
}