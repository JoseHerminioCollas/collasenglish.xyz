export type Faq = { question: string; answer: string };

// Used for the FAQ section on the home page and its FAQPage structured data.
export const faqs: Faq[] = [
  {
    question: "Are the classes online or in person?",
    answer:
      "Both. Jose teaches in person in the Cusco region, and online by video call for students anywhere in Peru or the world.",
  },
  {
    question: "Who are the classes for?",
    answer:
      "Adults at any level who want one-on-one English classes, especially English for work (meetings, emails, presentations, interviews) and preparation for English exams. Jose specializes in teaching Spanish speakers, and learners from every language background are welcome.",
  },
  {
    question: "What level do I need?",
    answer:
      "Any level, from complete beginner to advanced. The free assessment finds your level, and classes start from there.",
  },
  {
    question: "What happens in the free 15-minute assessment?",
    answer:
      "A short, relaxed conversation in English. Jose finds your level, asks about your goals, and suggests a class plan. It is free, with no obligation to sign up.",
  },
  {
    question: "Which English exams do you prepare students for?",
    answer:
      "Tell Jose which exam you are preparing for and your date. Classes focus on the skills that exam tests, with practice tasks and strategy.",
  },
  {
    question: "I don't speak Spanish. Can I still take classes?",
    answer:
      "Yes. Classes are in English, and Jose adapts them to each student's first language, goals and level.",
  },
  {
    question: "How much do classes cost?",
    answer:
      "Prices depend on how often you take classes and whether they are in person or online. Jose will tell you after your free assessment, or you can ask on WhatsApp any time.",
  },
  {
    question: "When can I take classes?",
    answer:
      "Monday to Friday 6:00 AM to 10:00 PM and Saturday 9:00 AM to 3:00 PM, Peru time (PET, UTC−5). Online students in other time zones can message Jose to find a time.",
  },
  {
    question: "Does Jose speak Spanish?",
    answer:
      "Yes. Jose specializes in teaching Spanish speakers. Classes are in English, and when you get stuck Jose explains in Spanish. He knows the mistakes Spanish speakers often make and how to fix them.",
  },
  {
    question: "How do I start?",
    answer:
      "Send Jose a message on WhatsApp or use the contact form to book your free 15-minute assessment.",
  },
];

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};
