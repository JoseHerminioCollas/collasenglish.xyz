import { WHATSAPP_DISPLAY, WhatsAppLink } from "./TrackedLink";
import { getDictionary } from "../_content";
import type { Locale } from "../_lib/i18n";

export default function ContactView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = t.contact;

  return (
    <section className="w-full flex flex-col items-center justify-center bg-background text-foreground font-sans px-6">
      <h1 className="text-3xl font-bold mb-4 text-center">{c.h1}</h1>
      <p className="text-lg max-w-2xl text-center mb-6">{c.intro}</p>
      <WhatsAppLink
        message={t.whatsapp.message}
        location="contact_page"
        className="px-6 py-3 mb-8 bg-foreground text-background rounded-lg shadow hover:opacity-90 transition text-center"
      >
        {t.whatsapp.label}: {WHATSAPP_DISPLAY}
      </WhatsAppLink>
      <p className="mb-4">{c.formIntro}</p>

      <iframe
        src="https://docs.google.com/forms/d/e/1FAIpQLScSufj0qyhn8LvTcSf7Mvm-oq0h2XQdWl_9x5to3uJ-5KR2mw/viewform?embedded=true"
        title={c.formTitle}
        className="w-full max-w-[640px] h-[1000px]"
      >
        …
      </iframe>
    </section>
  );
}
