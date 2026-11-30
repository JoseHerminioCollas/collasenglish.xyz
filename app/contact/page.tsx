import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Jose Collas: English Classes in Peru or Online",
  description:
    "Ask about English classes with Jose Collas, in person in Peru or online. Send a message through the contact form.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <section className="w-full flex flex-col items-center justify-center bg-background text-foreground font-sans px-6">
      <h1 className="text-3xl font-bold mb-6">Contact Jose Collas at Collas English</h1>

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