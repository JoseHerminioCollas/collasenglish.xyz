import Link from "next/link";
import { ContactCta, WhatsAppLink } from "./TrackedLink";
import { faqJsonLd, faqs } from "./faq";

const primaryButton =
  "px-6 py-3 bg-foreground text-background rounded-lg shadow hover:opacity-90 transition text-center";
const secondaryButton =
  "px-6 py-3 border border-foreground text-foreground rounded-lg hover:bg-foreground hover:text-background transition text-center";

const offers = [
  {
    title: "One-on-one classes",
    text: "Every class is just you and Jose, planned around your goals, your level and your schedule.",
  },
  {
    title: "Business English",
    text: "Meetings, emails, presentations and phone calls: the English you need at work.",
  },
  {
    title: "Exam preparation",
    text: "Practice and strategy for English exams, focused on the skills the exam tests.",
  },
  {
    title: "Specialist in Spanish speakers",
    text: "Jose knows the mistakes Spanish speakers make and how to fix them, and can explain in Spanish when you get stuck. Learners from every language background are welcome.",
  },
  {
    title: "All levels",
    text: "From complete beginner to advanced. The free assessment finds your level, and classes start from there.",
  },
  {
    title: "In Cusco or online",
    text: "Meet in person in the Cusco region, or take your classes online from anywhere.",
  },
];

const schedule = [
  { days: "Monday – Friday", hours: "6:00 AM – 10:00 PM" },
  { days: "Saturday", hours: "9:00 AM – 3:00 PM" },
];

const steps = [
  {
    title: "Get in touch",
    text: "Send a message on WhatsApp or through the contact form.",
  },
  {
    title: "Free 15-minute assessment",
    text: "A short conversation to find your level and talk about your goals.",
  },
  {
    title: "Your plan",
    text: "Jose suggests a class plan and schedule that fits you.",
  },
];

export default function HomePage() {
  return (
    <div className="w-full max-w-4xl flex flex-col items-center gap-16 px-2 sm:px-6 py-8">
      <section className="flex flex-col items-center text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-6">
          English classes with Jose Collas, in Cusco or online
        </h1>
        <p className="text-lg mb-10 max-w-2xl">
          One-on-one English for adults at every level, with a native,
          TEFL-certified teacher who specializes in Spanish speakers: business
          English and exam preparation. Start with a free 15-minute assessment.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <ContactCta location="home_hero" className={primaryButton}>
            Book your free assessment
          </ContactCta>
          <WhatsAppLink location="home_hero" className={secondaryButton}>
            Message Jose on WhatsApp
          </WhatsAppLink>
        </div>
      </section>

      <section className="w-full">
        <h2 className="text-3xl font-bold mb-6 text-center">What Jose offers</h2>
        <ul className="grid gap-6 sm:grid-cols-2">
          {offers.map(({ title, text }) => (
            <li key={title} className="border border-foreground/20 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold mb-6">Class times</h2>
        <dl className="grid grid-cols-[auto_auto] gap-x-8 gap-y-2 text-lg text-left mb-4">
          {schedule.map(({ days, hours }) => (
            <div key={days} className="contents">
              <dt className="font-semibold">{days}</dt>
              <dd>{hours}</dd>
            </div>
          ))}
        </dl>
        <p className="max-w-2xl">
          All times are Peru time (PET, UTC−5). Online students in other time
          zones are welcome: message Jose to find a time that works for you.
        </p>
      </section>

      <section className="flex flex-col items-center text-center">
        <h2 className="text-3xl font-bold mb-4">TEFL-certified teacher</h2>
        <p className="text-lg max-w-2xl">
          Jose holds a diploma in Teaching English as a Foreign Language (TEFL)
          from Máximo Nivel (September 2026), a 150-hour course with practical
          teaching experience.{" "}
          <Link href="/about_jose" className="underline hover:opacity-80">
            More about Jose
          </Link>
        </p>
      </section>

      <section className="w-full">
        <h2 className="text-3xl font-bold mb-6 text-center">How to start</h2>
        <ol className="grid gap-6 sm:grid-cols-3">
          {steps.map(({ title, text }, i) => (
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
        <h2 className="text-3xl font-bold mb-6 text-center">
          Frequently asked questions
        </h2>
        <div className="flex flex-col gap-3">
          {faqs.map(({ question, answer }) => (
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
        <h2 className="text-3xl font-bold mb-4">Prices</h2>
        <p className="text-lg max-w-2xl mb-8">
          Prices depend on how often you take classes and whether they are in
          person or online. Ask Jose after your free assessment, or send a
          message any time.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <ContactCta location="home_prices" className={primaryButton}>
            Contact Jose
          </ContactCta>
          <Link href="/about_jose" className={secondaryButton}>
            About Jose
          </Link>
        </div>
      </section>
    </div>
  );
}
